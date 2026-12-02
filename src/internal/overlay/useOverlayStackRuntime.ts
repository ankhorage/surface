import React from 'react';

import {
  createOverlayEntry,
  type OverlayDescriptor,
  type OverlayEntry,
  type OverlayStackActions,
  type OverlayStackRuntime,
  sortOverlayEntries,
} from './useOverlayStack.js';

interface OverlayStackRuntimeResult {
  readonly actions: OverlayStackActions;
  readonly value: OverlayStackRuntime;
}

/*** Owns overlay ordering and actions independently from the platform-specific host placement. */
export function useOverlayStackRuntime(): OverlayStackRuntimeResult {
  const orderRef = React.useRef(0);
  const [overlays, setOverlays] = React.useState<OverlayEntry[]>([]);
  const overlaysRef = React.useRef<OverlayEntry[]>([]);
  React.useEffect(() => {
    overlaysRef.current = overlays;
  }, [overlays]);

  const setOverlay = React.useCallback((id: string, descriptor: OverlayDescriptor) => {
    setOverlays((current) => {
      const existing = current.find((entry) => entry.id === id);
      const nextEntry = createOverlayEntry(id, existing?.order ?? orderRef.current++, descriptor);

      const next = !existing
        ? sortOverlayEntries([...current, nextEntry])
        : sortOverlayEntries(current.map((entry) => (entry.id === id ? nextEntry : entry)));
      overlaysRef.current = next;

      return next;
    });
  }, []);

  const removeOverlay = React.useCallback((id: string) => {
    setOverlays((current) => {
      const next = current.filter((entry) => !isOverlayDescendantOf(entry, id, current));
      overlaysRef.current = next;
      return next;
    });
  }, []);

  const dismissTopmost = React.useCallback(() => {
    const topmost = overlaysRef.current.at(-1);
    topmost?.onDismiss?.();
  }, []);
  const isDescendantOf = React.useCallback((id: string, ancestorId: string) => {
    const entry = overlaysRef.current.find((item) => item.id === id);
    return entry === undefined
      ? false
      : isOverlayDescendantOf(entry, ancestorId, overlaysRef.current);
  }, []);
  const isTopmost = React.useCallback((id: string) => overlaysRef.current.at(-1)?.id === id, []);

  const actions = React.useMemo(
    () => ({ dismissTopmost, isDescendantOf, isTopmost, removeOverlay, setOverlay }),
    [dismissTopmost, isDescendantOf, isTopmost, removeOverlay, setOverlay],
  );
  const value = React.useMemo(
    () => ({ dismissTopmost, isDescendantOf, isTopmost, overlays, removeOverlay, setOverlay }),
    [dismissTopmost, isDescendantOf, isTopmost, overlays, removeOverlay, setOverlay],
  );

  return { actions, value };
}

/*** Reports whether an entry is the removed overlay or descends from it in the shared stack. */
function isOverlayDescendantOf(
  entry: OverlayEntry,
  removedId: string,
  overlays: readonly OverlayEntry[],
): boolean {
  if (entry.id === removedId) return true;
  const parent =
    entry.parentId === undefined ? undefined : overlays.find((item) => item.id === entry.parentId);
  return parent === undefined ? false : isOverlayDescendantOf(parent, removedId, overlays);
}

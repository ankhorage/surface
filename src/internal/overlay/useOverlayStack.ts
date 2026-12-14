import React from 'react';

import { type OverlayLayer, resolveOverlayZIndex } from '../resolvers/resolveOverlayZIndex.js';

export interface OverlayEntry {
  id: string;
  layer: OverlayLayer;
  node: React.ReactNode;
  order: number;
  zIndex: number;
  parentId?: string;
  onDismiss?: () => void;
}

export interface OverlayDescriptor {
  layer: OverlayLayer;
  node: React.ReactNode;
  parentId?: string;
  onDismiss?: () => void;
}

export interface OverlayStackActions {
  dismissTopmost: () => void;
  isDescendantOf: (id: string, ancestorId: string) => boolean;
  isTopmost: (id: string) => boolean;
  removeOverlay: (id: string) => void;
  setOverlay: (id: string, overlay: OverlayDescriptor) => void;
}

export interface OverlayStackRuntime extends OverlayStackActions {
  overlays: OverlayEntry[];
}

export function sortOverlayEntries(entries: OverlayEntry[]): OverlayEntry[] {
  const perLayerCounts: Partial<Record<OverlayLayer, number>> = {};
  const normalizedEntries = [...entries]
    .sort((left, right) => left.order - right.order)
    .map((entry) => {
      const stackIndex = perLayerCounts[entry.layer] ?? 0;
      perLayerCounts[entry.layer] = stackIndex + 1;

      return {
        ...entry,
        zIndex: resolveOverlayZIndex(entry.layer, stackIndex),
      };
    });

  return normalizedEntries.sort((left, right) =>
    left.zIndex === right.zIndex ? left.order - right.order : left.zIndex - right.zIndex,
  );
}

export const OverlayStackContext = React.createContext<null | OverlayStackRuntime>(null);

export const OverlayStackActionsContext = React.createContext<null | OverlayStackActions>(null);

export const OverlayEntryContext = React.createContext<null | OverlayEntry>(null);

export function useOverlayStackActions(): null | OverlayStackActions {
  return React.use(OverlayStackActionsContext);
}

/*** Gets the current shared stack entry while rendering its portal content. */
export function useOverlayEntry(): null | OverlayEntry {
  return React.use(OverlayEntryContext);
}

export function createOverlayEntry(
  id: string,
  order: number,
  descriptor: OverlayDescriptor,
): OverlayEntry {
  return {
    id,
    layer: descriptor.layer,
    node: descriptor.node,
    order,
    zIndex: resolveOverlayZIndex(descriptor.layer, 0),
    ...(descriptor.parentId === undefined ? {} : { parentId: descriptor.parentId }),
    ...(descriptor.onDismiss === undefined ? {} : { onDismiss: descriptor.onDismiss }),
  };
}

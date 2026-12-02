import React from 'react';

import { Portal } from '../../../../../internal/overlay/Portal.js';
import {
  useOverlayEntry,
  useOverlayStackActions,
} from '../../../../../internal/overlay/useOverlayStack.js';
import { useControllableState } from '../../../../../internal/useControllableState.js';
import type { PopoverProps } from '../../../../../types/popover.js';
import { resolvePopoverPosition } from '../../../utils/resolvePopoverPosition.js';

const VIEWPORT_PADDING = 8;

/*** Renders the browser-only Popover without loading React Native implementation modules. */
export function BrowserPopover(props: PopoverProps) {
  const anchorRef = React.useRef<HTMLDivElement>(null);
  const [contentElement, setContentElement] = React.useState<HTMLDivElement | null>(null);
  const [open, setOpen] = useControllableState<boolean>({
    defaultValue: props.defaultOpen ?? false,
    onChange: props.onOpenChange,
    value: props.open,
  });
  const passive = props.interactionPolicy === 'passive';
  const close = React.useCallback(() => {
    if (!passive) setOpen(false);
  }, [passive, setOpen]);
  const toggle = React.useCallback(() => {
    if (!passive) setOpen(!open);
  }, [open, passive, setOpen]);
  const layout = useBrowserPopoverLayout(anchorRef, contentElement, open);
  const content = open ? (
    <BrowserPopoverContent
      anchorRef={anchorRef}
      close={close}
      closeOnOutsidePress={props.closeOnOutsidePress}
      contentElement={contentElement}
      layout={layout}
      offset={props.offset}
      placement={props.placement}
      setContentElement={setContentElement}
      testID={props.testID}
    >
      {props.children}
    </BrowserPopoverContent>
  ) : null;
  return (
    <>
      <div
        ref={anchorRef}
        style={anchorStyle}
        data-testid={props.testID ? `${props.testID}-anchor` : undefined}
      >
        {props.anchor({ close, open, toggle })}
      </div>
      <Portal layer="popover" onDismiss={close} visible={open}>
        {content}
      </Portal>
    </>
  );
}

/*** Closes the open browser overlay for a true outside pointer press or Escape. */
function useBrowserPopoverDismissal(
  anchorRef: React.RefObject<HTMLDivElement | null>,
  close: () => void,
  contentElement: HTMLDivElement | null,
  open: boolean,
  closeOnOutsidePress: boolean | undefined,
): void {
  const overlay = useOverlayEntry();
  const overlayActions = useOverlayStackActions();
  React.useEffect(() => {
    if (!open) return;
    const closeOnPointerDown = (event: PointerEvent) => {
      const { target } = event;
      if (!(target instanceof Node)) return;
      if (
        anchorRef.current?.contains(target) ||
        contentElement?.contains(target) ||
        isDescendantOverlayTarget(target, overlay?.id, overlayActions)
      )
        return;
      if (closeOnOutsidePress !== false) close();
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (overlay === null || overlayActions === null || overlayActions.isTopmost(overlay.id))
        close();
    };
    document.addEventListener('pointerdown', closeOnPointerDown);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOnPointerDown);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, [anchorRef, close, closeOnOutsidePress, contentElement, open, overlay, overlayActions]);
}

/*** Reports whether a browser event target belongs to a descendant portal overlay. */
function isDescendantOverlayTarget(
  target: Node,
  overlayId: string | undefined,
  overlayActions: ReturnType<typeof useOverlayStackActions>,
): boolean {
  if (overlayId === undefined || !(target instanceof Element)) return false;
  const targetParentId = target
    .closest('[data-surface-overlay-parent-id]')
    ?.getAttribute('data-surface-overlay-parent-id');
  return targetParentId === null || targetParentId === undefined || overlayActions === null
    ? false
    : overlayActions.isDescendantOf(targetParentId, overlayId);
}

/*** Renders one browser Popover body within its shared stack entry. */
function BrowserPopoverContent({
  anchorRef,
  children,
  close,
  closeOnOutsidePress,
  contentElement,
  layout,
  offset,
  placement,
  setContentElement,
  testID,
}: BrowserPopoverContentProps) {
  const overlay = useOverlayEntry();
  useBrowserPopoverDismissal(anchorRef, close, contentElement, true, closeOnOutsidePress);
  return (
    <div
      ref={setContentElement}
      data-surface-overlay-parent-id={overlay?.parentId}
      data-testid={testID ? `${testID}-content` : undefined}
      role="dialog"
      style={contentStyle({ offset, placement }, layout)}
    >
      {children}
    </div>
  );
}

interface BrowserPopoverContentProps {
  anchorRef: React.RefObject<HTMLDivElement | null>;
  children?: React.ReactNode;
  close: () => void;
  closeOnOutsidePress: boolean | undefined;
  contentElement: HTMLDivElement | null;
  layout: BrowserPopoverLayout | null;
  offset: PopoverProps['offset'];
  placement: PopoverProps['placement'];
  setContentElement: React.Dispatch<React.SetStateAction<HTMLDivElement | null>>;
  testID?: string;
}

/*** Tracks the anchor in viewport coordinates while the browser overlay is visible. */
function useBrowserPopoverLayout(
  anchorRef: React.RefObject<HTMLDivElement | null>,
  contentElement: HTMLDivElement | null,
  open: boolean,
): BrowserPopoverLayout | null {
  const [layout, setLayout] = React.useState<BrowserPopoverLayout | null>(null);
  React.useLayoutEffect(() => {
    if (!open) return;
    const anchor = anchorRef.current;
    if (anchor === null) return;
    const updateLayout = () => {
      const anchorRect = anchor.getBoundingClientRect();
      const contentRect = contentElement?.getBoundingClientRect();
      if (contentRect === undefined) return;
      setLayout({
        anchor: {
          height: anchorRect.height,
          width: anchorRect.width,
          x: anchorRect.x,
          y: anchorRect.y,
        },
        contentSize: { height: contentRect.height, width: contentRect.width },
        viewport: { height: window.innerHeight, width: window.innerWidth },
      });
    };
    updateLayout();
    window.addEventListener('resize', updateLayout);
    window.addEventListener('scroll', updateLayout, true);
    const observer =
      typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(updateLayout);
    observer?.observe(anchor);
    if (contentElement) observer?.observe(contentElement);
    return () => {
      window.removeEventListener('resize', updateLayout);
      window.removeEventListener('scroll', updateLayout, true);
      observer?.disconnect();
    };
  }, [anchorRef, contentElement, open]);
  return layout;
}

/*** Position browser content in the document overlay using the shared Popover placement contract. */
function contentStyle(
  props: Pick<PopoverProps, 'offset' | 'placement'>,
  layout: BrowserPopoverLayout | null,
): React.CSSProperties {
  if (layout === null)
    return {
      ...baseContentStyle,
      left: VIEWPORT_PADDING,
      top: VIEWPORT_PADDING,
      visibility: 'hidden',
    };
  const position = resolvePopoverPosition({
    anchor: layout.anchor,
    contentSize: layout.contentSize,
    offset: props.offset ?? 8,
    placement: props.placement ?? 'bottom-start',
    viewport: layout.viewport,
    viewportPadding: VIEWPORT_PADDING,
  });
  return { ...baseContentStyle, ...position, overflowY: 'auto' };
}

interface BrowserPopoverLayout {
  anchor: { height: number; width: number; x: number; y: number };
  contentSize: { height: number; width: number };
  viewport: { height: number; width: number };
}

const anchorStyle: React.CSSProperties = { display: 'inline-block' };
const baseContentStyle: React.CSSProperties = {
  pointerEvents: 'auto',
  position: 'fixed',
};

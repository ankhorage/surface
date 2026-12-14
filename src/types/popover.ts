import type React from 'react';

import type { InteractionPolicy } from './interactionPolicy.js';

export type PopoverPlacement =
  'bottom' | 'bottom-end' | 'bottom-start' | 'top' | 'top-end' | 'top-start';

export interface PopoverAnchorRenderProps {
  open: boolean;
  close: () => void;
  toggle: () => void;
}

export interface PopoverProps {
  children?: React.ReactNode;
  closeOnOutsidePress?: boolean;
  defaultOpen?: boolean;
  interactionPolicy?: InteractionPolicy;
  offset?: number;
  onOpenChange?: ((open: boolean) => void) | undefined;
  open?: boolean;
  placement?: PopoverPlacement;
  testID?: string;
  anchor: (controls: PopoverAnchorRenderProps) => React.ReactNode;
}

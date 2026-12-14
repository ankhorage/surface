import type React from 'react';

import type { InteractionPolicy } from './interactionPolicy.js';
import type { PopoverAnchorRenderProps } from './popover.js';

export type PopoverMenuActionIntent = 'danger' | 'default';

export interface PopoverMenuAction {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  disabled?: boolean;
  intent?: PopoverMenuActionIntent;
  leading?: React.ReactNode;
  selected?: boolean;
  trailing?: React.ReactNode;
  activate?: () => void;
}

export interface PopoverMenuProps {
  actions: readonly PopoverMenuAction[];
  closeOnSelect?: boolean;
  interactionPolicy?: InteractionPolicy;
  testID?: string;
  trigger: (controls: PopoverAnchorRenderProps) => React.ReactNode;
  dismiss?: () => void;
}

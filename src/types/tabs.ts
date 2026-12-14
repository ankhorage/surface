import type React from 'react';

import type { InteractionPolicy } from './interactionPolicy.js';
import type { ViewStyleProps } from './layout.js';

export type TabsVariant = 'attached' | 'line';

export interface TabsProps extends ViewStyleProps {
  children?: React.ReactNode;
  defaultValue?: string;
  onValueChange?: ((value: string) => void) | undefined;
  testID?: string;
  value?: string;
  variant?: TabsVariant;
}

export interface TabListProps {
  children?: React.ReactNode;
  fill?: boolean;
  testID?: string;
}

export interface TabProps {
  value: string;
  children?: React.ReactNode;
  disabled?: boolean;
  interactionPolicy?: InteractionPolicy;
  testID?: string;
  trailing?: React.ReactNode;
}

export interface TabPanelProps extends ViewStyleProps {
  value: string;
  children?: React.ReactNode;
  testID?: string;
}

export interface TabRegistration {
  disabled: boolean;
  value: string;
  focus: () => void;
}

export interface TabsContextValue {
  activeValue: string | undefined;
  focusedValue: string | undefined;
  tabs: readonly TabRegistration[];
  variant: TabsVariant;
  getPanelId: (value: string) => string;
  getTabId: (value: string) => string;
  registerTab: (tab: TabRegistration) => void;
  setActiveValue: (value: string) => void;
  setFocusedValue: (value: string | undefined) => void;
  unregisterTab: (value: string) => void;
}

export type TabNavigationKey =
  'ArrowDown' | 'ArrowLeft' | 'ArrowRight' | 'ArrowUp' | 'End' | 'Home';

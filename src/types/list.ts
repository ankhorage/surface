import type React from 'react';

import type { InteractionPolicyProps } from './interactionPolicy.js';

export interface ListProps {
  children?: React.ReactNode;
  testID?: string;
}

export interface ListItemProps extends InteractionPolicyProps {
  accessibilityLabel?: string;
  children?: React.ReactNode;
  compact?: boolean;
  description?: React.ReactNode;
  disabled?: boolean;
  leading?: React.ReactNode;
  onPress?: (() => void) | undefined;
  selected?: boolean;
  testID?: string;
  title?: React.ReactNode;
  trailing?: React.ReactNode;
}

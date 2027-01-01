import type React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';

import type { IconSource } from './icon.js';
import type { InteractionPolicyProps } from './interactionPolicy.js';

export interface ListOptions extends InteractionPolicyProps {
  bounces?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
  empty?: React.ReactNode;
  footer?: React.ReactNode;
  header?: React.ReactNode;
  horizontal?: boolean;
  initialNumToRender?: number;
  maxToRenderPerBatch?: number;
  onEndReachedThreshold?: number;
  refreshing?: boolean;
  /** The list owns scrolling when enabled. Disable for lists embedded in another scroll view. */
  scrollEnabled?: boolean;
  showSeparators?: boolean;
  showsScrollIndicator?: boolean;
  stickySectionHeadersEnabled?: boolean;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  windowSize?: number;
  onEndReached?: (event: { distanceFromEnd: number }) => void;
  onRefresh?: () => void;
  onVisibleItemsChange?: (event: { keys: readonly string[] }) => void;
}

export interface ListSection<T> {
  data: readonly T[];
  key: string;
  title?: React.ReactNode;
}

interface ListDataProps<T> extends ListOptions {
  children?: never;
  keyExtractor: (item: T, index: number) => string;
  renderItem: (item: T, index: number) => React.ReactNode;
}

export type ListProps<T = React.ReactNode> =
  | (ListDataProps<T> & { items: readonly T[]; sections?: never })
  | (ListDataProps<T> & { sections: readonly ListSection<T>[]; items?: never })
  | (ListOptions & {
      children?: React.ReactNode;
      items?: never;
      sections?: never;
    });

export type ListRendererProps<T> = ListOptions & {
  keyExtractor: (item: T, index: number) => string;
  renderItem: (item: T, index: number) => React.ReactNode;
} & (
    { data: readonly T[]; sections?: never } | { sections: readonly ListSection<T>[]; data?: never }
  );

interface ListItemBaseProps extends InteractionPolicyProps {
  accessibilityLabel?: string;
  children?: React.ReactNode;
  compact?: boolean;
  description?: React.ReactNode;
  disabled?: boolean;
  /** Render a custom leading visual at the row's token-derived size. */
  leading?: ((size: number) => React.ReactNode) | React.ReactNode;
  /** Renders the canonical icon at the row's token-derived size. */
  leadingIcon?: IconSource;
  selected?: boolean;
  testID?: string;
  title?: React.ReactNode;
  trailing?: React.ReactNode;
}

export type ListItemProps = ListItemBaseProps &
  (
    | { action: React.ReactNode; onPress?: never }
    | { action?: never; onPress?: (() => void) | undefined }
  );

import React from 'react';
import { useWindowDimensions } from 'react-native';

import { useInteractionTarget } from '../../../../core/interaction/useInteractionTarget.js';
import { resolveTextStyles } from '../../../../internal/resolvers/resolveTextStyles.js';
import type { IconSource } from '../../../../types/icon.js';
import type { ListItemProps } from '../../../../types/list.js';
import type { SurfaceTheme } from '../../../../types/theme.js';
import { Icon } from '../../../icon/public.js';
import { View } from '../../../layout/public.js';
import { Pressable } from '../../../pressable/public.js';
import { useTheme } from '../../../theme/runtime.js';
import { Text } from '../../../typography/public.js';

/*** Renders a static or interactive list item with shared row geometry and interaction states. */
export function ListItem(props: ListItemProps) {
  const { theme } = useTheme();
  const target = useInteractionTarget();
  if (props.action !== undefined || !props.onPress) return renderStaticListItem(props, theme);
  return renderInteractiveListItem({ ...props, onPress: props.onPress }, theme, target.size);
}

/*** Renders a non-pressable list item. */
function renderStaticListItem(props: ListItemProps, theme: SurfaceTheme) {
  return (
    <ListItemContent
      {...props}
      backgroundColor={props.selected ? theme.semantics.selection.background : 'transparent'}
    />
  );
}

/*** Renders a pressable list item with shared interaction-state presentation. */
function renderInteractiveListItem(
  props: ListItemProps & { onPress: NonNullable<ListItemProps['onPress']> },
  theme: SurfaceTheme,
  targetSize: number,
) {
  return (
    <Pressable
      accessibilityLabel={props.accessibilityLabel}
      accessibilityRole="button"
      accessibilityState={{ disabled: props.disabled ?? false, selected: props.selected ?? false }}
      disabled={props.disabled ?? false}
      interactionPolicy={props.interactionPolicy}
      justify="center"
      minHeight={targetSize}
      testID={props.testID}
      onPress={props.onPress}
    >
      {(state) => (
        <ListItemContent
          {...props}
          backgroundColor={resolveListItemBackground(theme, {
            hovered: state.hovered,
            pressed: state.pressed,
            selected: props.selected ?? false,
          })}
          disabled={state.disabled}
          testID={undefined}
        />
      )}
    </Pressable>
  );
}

interface ListItemBackgroundState {
  hovered: boolean;
  pressed: boolean;
  selected: boolean;
}

type ListItemContentProps = Omit<
  ListItemProps,
  'accessibilityLabel' | 'interactionPolicy' | 'onPress' | 'selected'
> & {
  backgroundColor: string;
};

/*** Resolves the neutral list-item background for one interaction state. */
function resolveListItemBackground(theme: SurfaceTheme, state: ListItemBackgroundState) {
  if (state.pressed) return theme.semantics.neutral.surfaceActive;
  if (state.hovered) return theme.semantics.neutral.surfaceHover;
  if (state.selected) return theme.semantics.selection.background;
  return 'transparent';
}

/*** Renders the shared visual row content for static and interactive list items. */
function ListItemContent({
  action,
  backgroundColor,
  children,
  compact = false,
  description,
  disabled = false,
  leading,
  leadingIcon,
  testID,
  title,
  trailing,
}: ListItemContentProps) {
  const { theme } = useTheme();
  const { fontScale } = useWindowDimensions();
  const leadingSize = resolveLeadingSize(
    theme,
    fontScale,
    description !== undefined || children !== undefined,
  );
  const content = children ?? renderDefaultContent(title, description, compact);

  return (
    <View
      align="center"
      bg={backgroundColor}
      direction="row"
      gap={compact ? 's' : 'm'}
      opacity={disabled ? 0.72 : 1}
      px="m"
      py={compact ? 's' : 'm'}
      testID={testID}
    >
      {renderLeadingSlot(leading, leadingIcon, leadingSize)}
      <View flex={1} minWidth={0}>
        {content}
      </View>
      {trailing !== undefined || action !== undefined ? (
        <View align="center" direction="row" flexShrink={1} gap="s">
          {trailing}
          {action}
        </View>
      ) : null}
    </View>
  );
}

/*** Renders the default title and description content when custom children are absent. */
function renderDefaultContent(
  title: React.ReactNode,
  description: React.ReactNode,
  compact: boolean,
) {
  if (title === undefined && description === undefined) return null;
  return (
    <View flex={1} gap="xs">
      {title !== undefined ? (
        <Text numberOfLines={compact ? 1 : undefined} variant="body" weight="medium">
          {title}
        </Text>
      ) : null}
      {description !== undefined ? (
        <Text emphasis="muted" numberOfLines={compact ? 2 : undefined} variant="bodySmall">
          {description}
        </Text>
      ) : null}
    </View>
  );
}

/*** Derives the leading slot from the effective title/supporting line metrics and system text scale. */
function resolveLeadingSize(theme: SurfaceTheme, fontScale: number, multiline: boolean): number {
  const body = resolveTextStyles(theme, { variant: 'body' });
  const supporting = resolveTextStyles(theme, { variant: 'bodySmall' });
  const titleHeight = body.lineHeight ?? theme.typography.sizes.m;
  const supportingHeight = supporting.lineHeight ?? theme.typography.sizes.s;
  return Math.round(
    (titleHeight + (multiline ? supportingHeight + theme.spacing.xs : 0)) * fontScale,
  );
}

/*** Renders a canonical icon or custom visual within the shared leading slot. */
function renderLeadingSlot(
  leading: ListItemProps['leading'],
  leadingIcon: IconSource | undefined,
  size: number,
) {
  if (leading === undefined && leadingIcon === undefined) return null;
  const content =
    typeof leading === 'function'
      ? leading(size)
      : (leading ?? (leadingIcon ? <Icon {...leadingIcon} size={size} /> : null));
  return (
    <View align="center" justify="center" minHeight={size} width={size}>
      {content}
    </View>
  );
}

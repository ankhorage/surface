import React from 'react';
import { Platform, Text as ReactNativeText, StyleSheet } from 'react-native';
import type { StyleProp, TextStyle } from 'react-native';

import { resolveResponsive, useResponsiveRuntime } from '../../../../core/responsive/index.js';
import type { Breakpoint } from '../../../../core/responsive/types.js';
import { resolveTextColor, resolveTextStyles } from '../../../../internal/resolvers/index.js';
import type { SurfaceTheme } from '../../../../types/theme.js';
import type { TextProps } from '../../../../types/typography.js';
import { useTheme } from '../../../theme/runtime.js';

/*** Renders body text using Surface semantic typography. */
export function Text(props: TextProps) {
  const { theme } = useTheme();
  const { breakpoint } = useResponsiveRuntime();
  const content = props.children ?? props.text ?? props.i18nKey ?? null;
  const resolvedStyle = resolveTextPresentation(theme, breakpoint, props);

  if (props.inline && Platform.OS === 'web')
    return renderInlineWebText(props, content, resolvedStyle);

  return renderNativeText(props, content, resolvedStyle);
}

/*** Renders text through the native host and forwards accessibility props. */
function renderNativeText(
  props: Pick<
    TextProps,
    | 'accessibilityHint'
    | 'accessibilityLabel'
    | 'accessibilityLiveRegion'
    | 'accessibilityRole'
    | 'nativeID'
    | 'numberOfLines'
    | 'selectable'
    | 'testID'
  >,
  content: React.ReactNode,
  style: StyleProp<TextStyle>,
) {
  return (
    <ReactNativeText
      accessibilityHint={props.accessibilityHint}
      accessibilityLabel={props.accessibilityLabel}
      accessibilityLiveRegion={props.accessibilityLiveRegion}
      accessibilityRole={props.accessibilityRole}
      nativeID={props.nativeID}
      numberOfLines={props.numberOfLines}
      selectable={props.selectable}
      style={style}
      testID={props.testID}
    >
      {content}
    </ReactNativeText>
  );
}

/*** Resolves body or inheriting inline typography from Surface theme tokens. */
function resolveTextPresentation(
  theme: SurfaceTheme,
  breakpoint: Breakpoint,
  props: Pick<
    TextProps,
    'align' | 'color' | 'emphasis' | 'inline' | 'italic' | 'style' | 'variant' | 'weight'
  >,
): StyleProp<TextStyle> {
  const variant = resolveResponsive(props.variant, breakpoint);
  const weight = resolveResponsive(props.weight, breakpoint);
  const align = resolveResponsive(props.align, breakpoint);
  const typography = resolveTextStyles(theme, { align, italic: props.italic, variant, weight });

  return [
    props.inline && (variant === undefined || variant === 'body')
      ? {
          fontFamily: weight !== undefined || props.italic ? typography.fontFamily : undefined,
          fontStyle: props.italic ? typography.fontStyle : undefined,
          fontWeight: weight !== undefined ? typography.fontWeight : undefined,
          textAlign: align,
        }
      : typography,
    !props.inline || props.color !== undefined || props.emphasis !== 'default'
      ? { color: resolveTextColor(theme, props.emphasis ?? 'default', props.color) }
      : undefined,
    props.style,
  ];
}

/*** Renders inline browser text without introducing a block host. */
function renderInlineWebText(
  props: TextProps,
  content: React.ReactNode,
  style: StyleProp<TextStyle>,
) {
  return React.createElement(
    'span',
    {
      'aria-label': props.accessibilityLabel,
      'data-testid': props.testID,
      id: props.nativeID,
      role: props.accessibilityRole,
      style: StyleSheet.flatten(style) as React.CSSProperties,
      title: props.accessibilityHint,
    },
    content,
  );
}

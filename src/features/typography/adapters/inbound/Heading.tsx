import React from 'react';
import { Platform, Text as ReactNativeText, StyleSheet } from 'react-native';
import type { StyleProp, TextStyle } from 'react-native';

import { resolveResponsive, useResponsiveRuntime } from '../../../../core/responsive/index.js';
import type { Breakpoint } from '../../../../core/responsive/types.js';
import type { SurfaceTheme } from '../../../../types/theme.js';
import type { HeadingProps } from '../../../../types/typography.js';
import { useTheme } from '../../../theme/runtime.js';
import { resolveHeadingTextStyle } from '../../utils/resolveHeadingTextStyle.js';

/*** Renders a semantic heading using Surface typography tokens. */
export function Heading({
  text,
  children,
  i18nKey,
  level = 2,
  size,
  align,
  color,
  emphasis = 'default',
  weight,
  italic = false,
  style,
  accessibilityHint,
  accessibilityLabel,
  nativeID,
  numberOfLines,
  selectable,
  testID,
}: HeadingProps) {
  const { theme } = useTheme();
  const { breakpoint } = useResponsiveRuntime();
  const content = children ?? text ?? i18nKey ?? null;
  const headingStyle = resolveHeadingPresentation(theme, breakpoint, {
    align,
    color,
    emphasis,
    italic,
    level,
    size,
    weight,
  });

  if (Platform.OS === 'web')
    return renderWebHeading(
      { accessibilityHint, accessibilityLabel, level, nativeID, numberOfLines, selectable, testID },
      content,
      [headingStyle, style],
    );

  return renderNativeHeading(
    { accessibilityHint, accessibilityLabel, nativeID, numberOfLines, selectable, testID },
    content,
    [headingStyle, style],
  );
}

/*** Renders the native heading with the header accessibility role. */
function renderNativeHeading(
  props: Pick<
    HeadingProps,
    | 'accessibilityHint'
    | 'accessibilityLabel'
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
      accessibilityRole="header"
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

/*** Resolves heading presentation independently of the semantic heading level. */
function resolveHeadingPresentation(
  theme: SurfaceTheme,
  breakpoint: Breakpoint,
  props: Pick<
    HeadingProps,
    'align' | 'color' | 'emphasis' | 'italic' | 'level' | 'size' | 'weight'
  >,
): TextStyle {
  return resolveHeadingTextStyle(
    theme,
    resolveResponsive(props.size, breakpoint) ?? props.level ?? 2,
    resolveResponsive(props.align, breakpoint),
    props.emphasis,
    props.color,
    resolveResponsive(props.weight, breakpoint),
    props.italic,
  );
}

/*** Renders the semantic browser heading with the resolved Surface style. */
function renderWebHeading(
  props: Pick<
    HeadingProps,
    | 'accessibilityHint'
    | 'accessibilityLabel'
    | 'level'
    | 'nativeID'
    | 'numberOfLines'
    | 'selectable'
    | 'testID'
  >,
  content: React.ReactNode,
  style: StyleProp<TextStyle>,
) {
  return React.createElement(
    `h${props.level}`,
    {
      'aria-label': props.accessibilityLabel,
      'data-testid': props.testID,
      id: props.nativeID,
      style: {
        margin: 0,
        ...StyleSheet.flatten(style),
        ...(props.numberOfLines === undefined
          ? null
          : {
              display: '-webkit-box',
              overflow: 'hidden',
              WebkitBoxOrient: 'vertical',
              WebkitLineClamp: props.numberOfLines,
            }),
        userSelect: props.selectable === false ? 'none' : undefined,
      } as React.CSSProperties,
      title: props.accessibilityHint,
    },
    content,
  );
}

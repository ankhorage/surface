import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { View as ReactNativeView, StyleSheet } from 'react-native';

import { useResponsiveRuntime } from '../../../../core/responsive/index.js';
import { resolvePointerEvents } from '../../../../internal/resolvePointerEvents.js';
import type { BackgroundCornerRadii } from '../../../../types/background.js';
import type { ViewProps } from '../../../../types/layout.js';
import { resolveViewStyles } from '../../../../utils/resolveViewStyles.js';
import { BackgroundLayers } from '../../../background/adapters/inbound/BackgroundLayers.js';
import { useTheme } from '../../../theme/runtime.js';

import { SafeAreaEdgesContext } from './SafeAreaEdgesContext.js';
import { useSafeAreaPadding } from './useSafeAreaPadding.js';

/*** Renders the token-aware responsive Surface adapter for React Native View. */
export function View(props: ViewProps) {
  const { theme } = useTheme();
  const { breakpoint } = useResponsiveRuntime();
  const resolved = resolveViewStyles(theme, breakpoint, props);
  const resolvedPointerEvents = props.pointerEvents
    ? resolvePointerEvents(props.pointerEvents)
    : null;
  const outline = resolveSelectionOutline(
    props.selectionDecoration,
    theme.semantics.highlight.outline,
  );
  const inheritedSafeAreaEdges = React.use(SafeAreaEdgesContext);
  const safeAreaInsets = useSafeAreaPadding({
    inheritedEdges: inheritedSafeAreaEdges,
    safeArea: props.safeArea ?? [],
    style: StyleSheet.flatten([resolved, resolvedPointerEvents?.style, props.style]) ?? {},
  });
  const viewStyle = [
    resolved,
    resolvedPointerEvents?.style,
    props.style,
    safeAreaInsets.style,
    outline,
  ];
  const selectionResponder = resolveSelectionResponder(props.selectionDecoration);
  const content = renderViewContent({
    accessible: props.accessible,
    accessibilityLabel: props.accessibilityLabel,
    accessibilityLabelledBy: props.accessibilityLabelledBy,
    accessibilityRole: props.accessibilityRole,
    accessibilityState: props.accessibilityState,
    backgroundLayers: props.backgroundLayers,
    children: props.children,
    host: { nativeID: props.nativeID, onLayout: props.onLayout, testID: props.testID },
    pointerEvents: resolvedPointerEvents,
    selectionResponder,
    viewStyle,
  });
  return (
    <SafeAreaEdgesContext value={safeAreaInsets.consumedEdges}>{content}</SafeAreaEdgesContext>
  );
}

/*** Renders the native View after responsive, interaction, and safe-area styles are resolved. */
function renderViewContent({
  accessible,
  accessibilityLabel,
  accessibilityLabelledBy,
  accessibilityRole,
  accessibilityState,
  backgroundLayers,
  children,
  host,
  pointerEvents,
  selectionResponder,
  viewStyle,
}: Pick<
  ViewProps,
  | 'accessibilityLabel'
  | 'accessibilityLabelledBy'
  | 'accessibilityRole'
  | 'accessibilityState'
  | 'accessible'
  | 'backgroundLayers'
  | 'children'
> & {
  host: Pick<ViewProps, 'nativeID' | 'onLayout' | 'testID'>;
  pointerEvents: null | ReturnType<typeof resolvePointerEvents>;
  selectionResponder: ReturnType<typeof resolveSelectionResponder>;
  viewStyle: StyleProp<ViewStyle>;
}) {
  return (
    <ReactNativeView
      {...pointerEvents?.props}
      accessibilityLabel={accessibilityLabel}
      accessibilityLabelledBy={accessibilityLabelledBy}
      accessibilityRole={accessibilityRole}
      accessibilityState={accessibilityState}
      accessible={accessible}
      {...host}
      style={viewStyle}
      onResponderRelease={selectionResponder.onResponderRelease}
      onResponderTerminationRequest={selectionResponder.onResponderTerminationRequest}
      onStartShouldSetResponder={selectionResponder.onStartShouldSetResponder}
    >
      {renderBackgroundLayers(backgroundLayers, viewStyle)}
      {children}
    </ReactNativeView>
  );
}

/*** Renders BackgroundLayers only when View has authored background content. */
function renderBackgroundLayers(
  backgroundLayers: ViewProps['backgroundLayers'],
  viewStyle: StyleProp<ViewStyle>,
) {
  if (!backgroundLayers || backgroundLayers.length === 0) return null;
  return <BackgroundLayers cornerRadii={resolveCornerRadii(viewStyle)} layers={backgroundLayers} />;
}

/*** Resolves direct target responder behavior while allowing scroll views to take an active gesture. */
function resolveSelectionResponder(selectionDecoration: ViewProps['selectionDecoration']) {
  const enabled =
    selectionDecoration?.interactionPolicy !== 'passive' &&
    selectionDecoration?.onPress !== undefined;
  return {
    onResponderRelease: enabled ? selectionDecoration.onPress : undefined,
    onResponderTerminationRequest: enabled ? () => true : undefined,
    onStartShouldSetResponder: enabled ? () => true : undefined,
  };
}

/*** Resolves a cross-platform outline that decorates the target box without changing its layout. */
function resolveSelectionOutline(
  selectionDecoration: ViewProps['selectionDecoration'],
  outlineColor: string,
) {
  if (!selectionDecoration?.selected) return undefined;
  return { outlineColor, outlineOffset: 0, outlineStyle: 'solid' as const, outlineWidth: 2 };
}

/*** Picks the effective corner radii from the final View style so layers clip like the View. */
function resolveCornerRadii(style: StyleProp<ViewStyle>): BackgroundCornerRadii {
  const flat = StyleSheet.flatten(style) ?? {};
  return {
    borderRadius: flat.borderRadius,
    borderTopLeftRadius: flat.borderTopLeftRadius,
    borderTopRightRadius: flat.borderTopRightRadius,
    borderBottomLeftRadius: flat.borderBottomLeftRadius,
    borderBottomRightRadius: flat.borderBottomRightRadius,
    borderTopStartRadius: flat.borderTopStartRadius,
    borderTopEndRadius: flat.borderTopEndRadius,
    borderBottomStartRadius: flat.borderBottomStartRadius,
    borderBottomEndRadius: flat.borderBottomEndRadius,
  };
}

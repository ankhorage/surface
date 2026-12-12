import React from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { StyleSheet, View as ReactNativeView } from 'react-native';
import { SafeAreaInsetsContext } from 'react-native-safe-area-context';

import { useResponsiveRuntime } from '../../../../core/responsive/index.js';
import { resolvePointerEvents } from '../../../../internal/resolvePointerEvents.js';
import type { BackgroundCornerRadii } from '../../../../types/background.js';
import type { SafeAreaEdge, ViewProps } from '../../../../types/layout.js';
import { resolveViewStyles } from '../../../../utils/resolveViewStyles.js';
import { BackgroundLayers } from '../../../background/adapters/inbound/BackgroundLayers.js';
import { useTheme } from '../../../theme/runtime.js';
import { resolveSafeAreaInsets } from '../../utils/resolveSafeAreaInsets.js';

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
    resolved,
    pointerEventsStyle: StyleSheet.flatten(resolvedPointerEvents?.style) ?? undefined,
    safeArea: props.safeArea ?? false,
    style: props.style,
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
    nativeID: props.nativeID,
    pointerEvents: resolvedPointerEvents,
    selectionResponder,
    testID: props.testID,
    viewStyle,
  });
  return safeAreaInsets.consumedEdges === inheritedSafeAreaEdges ? (
    content
  ) : (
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
  nativeID,
  pointerEvents,
  selectionResponder,
  testID,
  viewStyle,
}: Pick<
  ViewProps,
  | 'accessible'
  | 'accessibilityLabel'
  | 'accessibilityLabelledBy'
  | 'accessibilityRole'
  | 'accessibilityState'
  | 'backgroundLayers'
  | 'children'
  | 'nativeID'
  | 'testID'
> & {
  pointerEvents: ReturnType<typeof resolvePointerEvents> | null;
  selectionResponder: ReturnType<typeof resolveSelectionResponder>;
  viewStyle: StyleProp<ViewStyle>;
}) {
  return (
    <ReactNativeView
      {...pointerEvents?.props}
      accessible={accessible}
      accessibilityLabel={accessibilityLabel}
      accessibilityLabelledBy={accessibilityLabelledBy}
      accessibilityRole={accessibilityRole}
      accessibilityState={accessibilityState}
      nativeID={nativeID}
      onResponderRelease={selectionResponder.onResponderRelease}
      onResponderTerminationRequest={selectionResponder.onResponderTerminationRequest}
      onStartShouldSetResponder={selectionResponder.onStartShouldSetResponder}
      testID={testID}
      style={viewStyle}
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
  return <BackgroundLayers layers={backgroundLayers} cornerRadii={resolveCornerRadii(viewStyle)} />;
}

const SafeAreaEdgesContext = React.createContext<readonly SafeAreaEdge[]>([]);

const zeroInsets = { bottom: 0, left: 0, right: 0, top: 0 };

/*** Resolves View safe-area padding while carrying consumed edges to descendant Views. */
function useSafeAreaPadding({
  inheritedEdges,
  pointerEventsStyle,
  resolved,
  safeArea,
  style,
}: Pick<ViewProps, 'safeArea' | 'style'> & {
  inheritedEdges: readonly SafeAreaEdge[];
  pointerEventsStyle: ViewStyle | undefined;
  resolved: ViewStyle;
}) {
  const insets = React.use(SafeAreaInsetsContext);
  return resolveSafeAreaInsets({
    inheritedEdges,
    insets: insets ?? zeroInsets,
    safeArea,
    style: StyleSheet.flatten([resolved, pointerEventsStyle, style]) ?? {},
  });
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

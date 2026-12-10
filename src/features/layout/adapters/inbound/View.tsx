import React from 'react';
import { View as ReactNativeView } from 'react-native';

import { useResponsiveRuntime } from '../../../../core/responsive/index.js';
import { resolvePointerEvents } from '../../../../internal/resolvePointerEvents.js';
import type { ViewProps } from '../../../../types/layout.js';
import { resolveViewStyles } from '../../../../utils/resolveViewStyles.js';
import { BackgroundLayers } from '../../../background/adapters/inbound/BackgroundLayers.js';
import { useTheme } from '../../../theme/runtime.js';

/*** Renders the token-aware responsive Surface adapter for React Native View. */
export function View({
  accessible,
  accessibilityLabel,
  accessibilityLabelledBy,
  accessibilityRole,
  accessibilityState,
  backgroundLayers,
  children,
  nativeID,
  pointerEvents,
  selectionDecoration,
  style,
  testID,
  ...props
}: ViewProps) {
  const { theme } = useTheme();
  const { breakpoint } = useResponsiveRuntime();
  const resolved = resolveViewStyles(theme, breakpoint, props);
  const resolvedPointerEvents = pointerEvents ? resolvePointerEvents(pointerEvents) : null;
  const selectionResponder = resolveSelectionResponder(selectionDecoration);

  return (
    <ReactNativeView
      {...resolvedPointerEvents?.props}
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
      style={[
        resolved,
        resolvedPointerEvents?.style,
        style,
        resolveSelectionOutline(selectionDecoration, theme.semantics.highlight.outline),
      ]}
    >
      {backgroundLayers && backgroundLayers.length > 0 ? (
        <BackgroundLayers
          layers={backgroundLayers}
          radius={resolved.borderRadius as number | undefined}
        />
      ) : null}
      {children}
    </ReactNativeView>
  );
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

import React from 'react';
import { StyleSheet, View as ReactNativeView } from 'react-native';

import { resolvePointerEvents } from '../../../../internal/resolvePointerEvents.js';
import type {
  BackgroundLayer,
  BackgroundLayersProps,
  GradientRenderer,
} from '../../../../types/background.js';
import type { SurfaceTheme } from '../../../../types/theme.js';
import { Image } from '../../../image/public.js';
import { useTheme } from '../../../theme/runtime.js';
import { resolveToken } from '../../../theme/utils/resolveToken.js';
import { resolveBackgroundLayerKey } from '../../utils/resolveBackgroundLayerKey.js';
import { GradientRendererContext } from './GradientRendererContext.js';

const styles = StyleSheet.create({
  fill: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, overflow: 'hidden' },
});

/*** Renders ordered, decorative color, image and gradient layers behind sibling content. */
export function BackgroundLayers({ layers, radius }: BackgroundLayersProps) {
  const { theme } = useTheme();
  const renderGradient = React.use(GradientRendererContext);
  const pointer = resolvePointerEvents('none');

  return (
    <ReactNativeView
      {...pointer.props}
      accessibilityElementsHidden
      aria-hidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.fill, { borderRadius: radius }, pointer.style]}
    >
      {layers.map((layer, index) => renderLayer(layer, index, theme, renderGradient))}
    </ReactNativeView>
  );
}

/*** Renders one layer into the shared filled box, or null when the host cannot paint it. */
function renderLayer(
  layer: BackgroundLayer,
  index: number,
  theme: SurfaceTheme,
  renderGradient: GradientRenderer | null,
) {
  const key = resolveBackgroundLayerKey(layer, index);
  switch (layer.type) {
    case 'color':
      return (
        <ReactNativeView
          key={key}
          style={[styles.fill, { backgroundColor: resolveToken(theme.colors, layer.color) }]}
        />
      );
    case 'image':
      return (
        <Image
          key={key}
          alt=""
          fit={layer.fit ?? 'cover'}
          height="100%"
          source={layer.source}
          style={styles.fill}
          width="100%"
        />
      );
    case 'gradient':
      if (renderGradient === null) return null;
      return (
        <React.Fragment key={key}>
          {renderGradient({
            colors: layer.colors.map((color) => resolveToken(theme.colors, color)),
            locations: layer.locations,
            start: layer.start,
            end: layer.end,
            style: styles.fill,
          })}
        </React.Fragment>
      );
  }
}

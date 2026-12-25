import React from 'react';
import { View as ReactNativeView, StyleSheet } from 'react-native';

import { resolvePointerEvents } from '../../../../internal/resolvePointerEvents.js';
import type {
  BackgroundLayer,
  BackgroundLayersProps,
  GradientBackgroundLayer,
  GradientRenderer,
  GradientRendererProps,
} from '../../../../types/background.js';
import type { ColorValue } from '../../../../types/layout.js';
import type { SurfaceTheme } from '../../../../types/theme.js';
import { resolveColorPaint } from '../../../../utils/resolveColorPaint.js';
import { Image } from '../../../image/public.js';
import { useTheme } from '../../../theme/runtime.js';
import { resolveBackgroundLayerKey } from '../../utils/resolveBackgroundLayerKey.js';

import { GradientRendererContext } from './GradientRendererContext.js';
import { IntrinsicImageLayer } from './IntrinsicImageLayer.js';

const styles = StyleSheet.create({
  fill: { bottom: 0, left: 0, overflow: 'hidden', position: 'absolute', right: 0, top: 0 },
});

/*** Renders ordered, decorative color, image and gradient layers behind sibling content. */
export function BackgroundLayers({ layers, cornerRadii }: BackgroundLayersProps) {
  const { theme } = useTheme();
  const GradientRenderer = React.use(GradientRendererContext);
  const pointer = resolvePointerEvents('none');

  return (
    <ReactNativeView
      {...pointer.props}
      accessibilityElementsHidden
      aria-hidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.fill, cornerRadii, pointer.style]}
    >
      {layers.map((layer, index) => renderLayer(layer, index, theme, GradientRenderer))}
    </ReactNativeView>
  );
}

/*** Renders one layer into the shared filled box, or null when the host cannot paint it. */
function renderLayer(
  layer: BackgroundLayer,
  index: number,
  theme: SurfaceTheme,
  GradientRenderer: GradientRenderer | null,
) {
  const key = resolveBackgroundLayerKey(layer, index);
  switch (layer.type) {
    case 'color':
      return (
        <ReactNativeView
          key={key}
          style={[styles.fill, { backgroundColor: resolveColorPaint(theme, layer.color) }]}
        />
      );
    case 'image':
      if (layer.fit === 'none') return <IntrinsicImageLayer key={key} layer={layer} />;
      return (
        <Image
          alt=""
          fit={layer.fit ?? 'cover'}
          height="100%"
          key={key}
          source={layer.source}
          style={styles.fill}
          width="100%"
        />
      );
    case 'gradient':
      if (GradientRenderer === null) return null;
      return (
        <GradientRenderer key={key} {...resolveGradientProps(layer, theme)} style={styles.fill} />
      );
  }
}

/*** Resolves theme tokens while preserving the two-or-more color tuple. */
function resolveGradientProps(
  layer: GradientBackgroundLayer,
  theme: SurfaceTheme,
): Omit<GradientRendererProps, 'style'> {
  const [first, second, ...rest] = layer.colors;
  const resolve = (color: ColorValue) => resolveColorPaint(theme, color);
  return {
    colors: [resolve(first), resolve(second), ...rest.map(resolve)],
    locations: layer.locations,
    start: layer.start,
    end: layer.end,
  };
}

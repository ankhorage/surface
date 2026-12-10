import type { BackgroundLayer } from '../../../types/background.js';

/*** Builds a stable key for a layer; position is part of identity because order is meaningful. */
export function resolveBackgroundLayerKey(layer: BackgroundLayer, index: number): string {
  return `${index}:${layer.type}`;
}

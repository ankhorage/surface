export type OverlayLayer = 'drawer' | 'menu' | 'modal' | 'popover' | 'toast' | 'tooltip';

const BASE_Z_INDEX: Record<OverlayLayer, number> = {
  drawer: 1100,
  menu: 1200,
  modal: 1000,
  popover: 1250,
  toast: 1400,
  tooltip: 1300,
};

export function resolveOverlayZIndex(layer: OverlayLayer, stackIndex = 0): number {
  return BASE_Z_INDEX[layer] + stackIndex;
}

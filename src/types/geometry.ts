import type { ControlSize } from './control.js';

/** Which text role a control renders: an action label or an editable value. */
export type ControlContent = 'input' | 'label';

/** The only supported density profiles. */
export type Density = 'comfortable' | 'compact';

/** Spacing, sizing and shape roles selected by one density profile. */
export interface DensityRecipe {
  cardPadding: number;
  cardRadius: number;
  controlSize: ControlSize;
  fieldSize: ControlSize;
  groupGap: number;
  relatedGap: number;
  sectionGap: number;
}

/** Pointer modality evidence; only `fine` is positively fine-pointer-only. */
export type InputModality = 'coarse' | 'fine' | 'mixed' | 'pen' | 'unknown';

/** Effective interaction target resolved for one input modality. */
export interface InteractionTarget {
  floor: number;
  modality: InputModality;
  size: number;
}

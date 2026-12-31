import { INTERACTION_TARGETS } from '../../constants/geometry.js';
import type { InputModality, InteractionTarget } from '../../types/geometry.js';

/*** Resolves the effective target edge length; only a positively fine pointer relaxes it. */
export function resolveInteractionTarget(modality: InputModality = 'unknown'): InteractionTarget {
  return {
    floor: INTERACTION_TARGETS.floor,
    modality,
    size: modality === 'fine' ? INTERACTION_TARGETS.fine : INTERACTION_TARGETS.coarse,
  };
}

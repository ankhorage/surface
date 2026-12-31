import { useInteractionTarget } from './useInteractionTarget.js';

/***
 * Reserves the effective target around a selection control without enlarging what it paints.
 * A control without a label is centered inside the reserved box.
 */
export function useReservedTarget(labelled: boolean) {
  const { size } = useInteractionTarget();
  return {
    align: labelled ? undefined : ('center' as const),
    justify: 'center' as const,
    minHeight: size,
    minWidth: size,
  };
}

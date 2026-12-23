import type { ComponentProps } from 'react';
import { Modal as ReactNativeModal } from 'react-native';

import type { ModalProps } from '../../../../types/modal.js';
import { hasSwatchReferenceShape } from '../../../../utils/hasSwatchReferenceShape.js';
import { resolveSwatchPaint } from '../../../../utils/resolveSwatchPaint.js';
import { useTheme } from '../../../theme/adapters/inbound/useTheme.js';

/***
 * React Native `Modal` whose `backdropColor` also accepts a swatch reference from the active theme.
 * Every other prop, including `ref`, reaches React Native unchanged.
 */
export function Modal({
  backdropColor,
  ...props
}: ModalProps & Pick<ComponentProps<typeof ReactNativeModal>, 'ref'>) {
  const { theme } = useTheme();
  const paint = hasSwatchReferenceShape(backdropColor)
    ? resolveSwatchPaint(theme.colorSwatches, backdropColor)
    : backdropColor;

  return <ReactNativeModal {...props} {...(paint === undefined ? {} : { backdropColor: paint })} />;
}

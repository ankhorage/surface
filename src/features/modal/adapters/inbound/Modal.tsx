import type { ComponentPropsWithRef } from 'react';
import { Modal as ReactNativeModal } from 'react-native';

import { isRecord } from '@ankhorage/utility/object';

import { BREAKPOINT_ORDER } from '../../../../core/responsive/breakpoints.js';
import type { ModalProps } from '../../../../types/modal.js';
import { hasSwatchReferenceShape } from '../../../../utils/hasSwatchReferenceShape.js';
import { resolveSwatchPaint } from '../../../../utils/resolveSwatchPaint.js';
import { useEscapeLayer } from '../../../overlay/public.js';
import { useTheme } from '../../../theme/adapters/inbound/useTheme.js';

/***
 * React Native `Modal` whose `backdropColor` also accepts a swatch reference from the active theme.
 * Every other prop, including `ref`, and every React Native color value reaches React Native
 * unchanged. A breakpoint record is rejected with a `TypeError`.
 */
export function Modal({
  backdropColor,
  ...props
}: ModalProps & Pick<ComponentPropsWithRef<typeof ReactNativeModal>, 'ref'>) {
  const { theme } = useTheme();
  // React Native Web closes the Modal itself; the layer keeps Escape from reaching what is below.
  useEscapeLayer(props.visible !== false);
  if (isBreakpointRecord(backdropColor)) {
    throw new TypeError('[surface] Modal backdropColor does not accept a breakpoint record.');
  }
  const paint = hasSwatchReferenceShape(backdropColor)
    ? resolveSwatchPaint(theme.colorSwatches, backdropColor)
    : backdropColor;

  return <ReactNativeModal {...props} {...(paint === undefined ? {} : { backdropColor: paint })} />;
}

/***
 * Recognize an untyped breakpoint record, including an empty one. React Native's opaque color
 * objects carry no breakpoint key.
 */
function isBreakpointRecord(value: unknown): boolean {
  if (!isRecord(value)) return false;
  const keys = Object.keys(value);
  return keys.length === 0 || BREAKPOINT_ORDER.some((breakpoint) => keys.includes(breakpoint));
}

import type { IconProps } from '../../../../types/icon.js';
import { useResolvedIconProps } from '../../utils/useResolvedIconProps.js';

import { PortableIcon } from './PortableIcon.js';

/*** Renders a theme-aware font or SVG icon through the portable icon adapter. */
export function Icon(props: IconProps) {
  return <PortableIcon {...useResolvedIconProps(props)} />;
}

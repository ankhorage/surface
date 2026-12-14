import type { IconProps } from '../../../../types/icon.js';
import { useResolvedIconProps } from '../../utils/useResolvedIconProps.js';

import { PortableIcon } from './PortableIcon.web.js';

/*** Renders browser icons through the existing browser-safe portable adapter. */
export function Icon(props: IconProps) {
  return <PortableIcon {...useResolvedIconProps(props)} />;
}

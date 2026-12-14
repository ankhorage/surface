import React from 'react';

import type { IconButtonProps } from '../../../../types/button.js';
import { Icon } from '../../../icon/public.js';

import { ButtonPresentation } from './ButtonPresentation.js';

/*** Renders a compact accessible icon-only action control through the canonical Button. */
export function IconButton({ icon, variant = 'ghost', ...props }: IconButtonProps) {
  return <ButtonPresentation {...props} Icon={Icon} leadingIcon={icon} variant={variant} />;
}

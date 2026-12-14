import React from 'react';

import type { IconButtonProps } from '../../../../types/button.js';
import { Icon } from '../../../icon/adapters/inbound/Icon.web.js';

import { ButtonPresentation } from './ButtonPresentation.js';

/*** Renders IconButton through the browser-safe Icon platform adapter. */
export function IconButton({ icon, variant = 'ghost', ...props }: IconButtonProps) {
  return <ButtonPresentation {...props} Icon={Icon} leadingIcon={icon} variant={variant} />;
}

import React from 'react';

import type { GradientRendererProviderProps } from '../../../../types/background.js';

import { GradientRendererContext } from './GradientRendererContext.js';

/*** Supplies the host gradient renderer; Surface never renders gradients itself. */
export function GradientRendererProvider({ children, renderer }: GradientRendererProviderProps) {
  return <GradientRendererContext value={renderer}>{children}</GradientRendererContext>;
}

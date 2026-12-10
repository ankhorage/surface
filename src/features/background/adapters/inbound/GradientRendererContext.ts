import { createContext } from 'react';

import type { GradientRenderer } from '../../../../types/background.js';

/*** Holds the host-supplied gradient renderer used by gradient background layers. */
export const GradientRendererContext = createContext<GradientRenderer | null>(null);

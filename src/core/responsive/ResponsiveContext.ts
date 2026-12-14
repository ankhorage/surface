import { createContext } from 'react';

import type { ResponsiveRuntime } from './types.js';

export const ResponsiveContext = createContext<null | ResponsiveRuntime>(null);

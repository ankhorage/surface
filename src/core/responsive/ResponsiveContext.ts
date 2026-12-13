import { createContext } from 'react';

import type { ResponsiveRuntime } from './types.js';

export const ResponsiveContext = createContext<ResponsiveRuntime | null>(null);

import React from 'react';

import type { SafeAreaEdge } from '../../../../types/layout.js';

/*** Tracks safe-area edges consumed by ancestor Views. */
export const SafeAreaEdgesContext = React.createContext<readonly SafeAreaEdge[]>([]);

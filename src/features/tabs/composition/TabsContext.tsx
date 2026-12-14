import React from 'react';

import type { TabsContextValue } from '../../../types/tabs.js';

export const TabsContext = React.createContext<null | TabsContextValue>(null);

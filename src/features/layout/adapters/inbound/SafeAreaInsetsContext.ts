import React from 'react';

/*** Provides the shared browser-safe safe-area context when no native host is selected. */
export const SafeAreaInsetsContext = React.createContext<{
  bottom: number;
  left: number;
  right: number;
  top: number;
} | null>(null);

import React from 'react';

/*** Provides zero safe-area insets when a browser render has no native host provider. */
export const SafeAreaInsetsContext = React.createContext<{
  bottom: number;
  left: number;
  right: number;
  top: number;
} | null>(null);

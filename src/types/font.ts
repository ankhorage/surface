import type { ReactNode } from 'react';

export interface FontRuntime {
  activeFontId: null | string;
  fontsLoaded: boolean;
  setActiveFontId: (id: string) => void;
}

export interface FontProviderProps {
  children: ReactNode;
  fontsLoaded: boolean;
  activeFontId?: null | string;
  onActiveFontChange?: (id: string) => void;
}

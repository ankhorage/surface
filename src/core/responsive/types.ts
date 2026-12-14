import type { BREAKPOINTS } from './breakpoints.js';

export type Breakpoint = keyof typeof BREAKPOINTS;

export type Responsive<T> = Partial<Record<Breakpoint, T>> | T;

export interface ResponsiveRuntime {
  breakpoint: Breakpoint;
  width: number;
}

import type React from 'react';

import type { InteractionPolicy } from './interactionPolicy.js';
import type { SurfaceStatusColor } from './surfaceColor.js';

export type ToastStatus = 'default' | SurfaceStatusColor;

export interface ToastProps {
  description?: React.ReactNode;
  interactionPolicy?: InteractionPolicy;
  onDismiss?: (() => void) | undefined;
  status?: ToastStatus;
  testID?: string;
  title?: React.ReactNode;
}

export interface ToastOptions extends Omit<ToastProps, 'onDismiss'> {
  duration?: number;
  id?: string;
}

export interface ToastProviderProps {
  children: React.ReactNode;
  defaultDuration?: number;
}

export interface ToastController {
  dismissToast: (id: string) => void;
  showToast: (options: ToastOptions) => string;
}

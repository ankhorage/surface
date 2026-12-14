import type React from 'react';

import type { InteractionPolicy } from './interactionPolicy.js';

export interface TooltipProps {
  children?: React.ReactNode;
  content?: React.ReactNode;
  delay?: number;
  interactionPolicy?: InteractionPolicy;
  placement?: 'bottom' | 'top';
  testID?: string;
}

import type React from 'react';

import type { ControlSize } from './control.js';

/*** Presentation contract for the shared input and selection field frame. */
export interface FieldFrameProps {
  children: React.ReactNode;
  disabled?: boolean;
  focused?: boolean;
  invalid?: boolean;
  leadingAccessory?: React.ReactNode;
  leadingAccessoryWidth?: number;
  multiline?: boolean;
  numberOfLines?: number;
  readOnly?: boolean;
  size?: ControlSize;
  trailingAccessory?: React.ReactNode;
  trailingAccessoryWidth?: number;
}

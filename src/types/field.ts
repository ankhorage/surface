import type React from 'react';

export interface FieldProps {
  children?: React.ReactNode;
  disabled?: boolean;
  errorText?: React.ReactNode;
  helperText?: React.ReactNode;
  invalid?: boolean;
  label?: React.ReactNode;
  readOnly?: boolean;
  required?: boolean;
  testID?: string;
}

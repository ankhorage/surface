import type React from 'react';

/*** Reports whether radio button content should use the built-in text-label presentation. */
export function isRadioTextContent(children: React.ReactNode): children is number | string {
  return typeof children === 'string' || typeof children === 'number';
}

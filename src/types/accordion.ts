import type React from 'react';
import type { PressableProps, ViewProps } from 'react-native';

import type { InteractionPolicy, InteractionPolicyProps } from './interactionPolicy.js';

export type AccordionMode = 'multiple' | 'single';

interface AccordionBaseProps extends Omit<ViewProps, 'children'>, InteractionPolicyProps {
  children?: React.ReactNode;
  disabled?: boolean;
}

export interface AccordionSingleProps extends AccordionBaseProps {
  collapsible?: boolean;
  defaultValue?: string;
  type?: 'single';
  value?: string;
  onValueChange?: (value: string | undefined) => void;
}

export interface AccordionMultipleProps extends AccordionBaseProps {
  type: 'multiple';
  collapsible?: never;
  defaultValue?: readonly string[];
  value?: readonly string[];
  onValueChange?: (value: readonly string[]) => void;
}

export type AccordionProps = AccordionMultipleProps | AccordionSingleProps;

export interface AccordionItemProps extends Omit<ViewProps, 'children'>, InteractionPolicyProps {
  value: string;
  children?: React.ReactNode;
  disabled?: boolean;
}

export interface AccordionTriggerProps
  extends
    Omit<
      PressableProps,
      'accessibilityRole' | 'accessibilityState' | 'children' | 'disabled' | 'onPress'
    >,
    InteractionPolicyProps {
  children?: PressableProps['children'];
  disabled?: boolean;
}

export interface AccordionContentProps extends Omit<ViewProps, 'children'> {
  children?: React.ReactNode;
  forceMount?: boolean;
}

export interface AccordionContextValue {
  disabled: boolean;
  interactionPolicy: InteractionPolicy;
  mode: AccordionMode;
  openValues: readonly string[];
  toggleValue: (value: string) => void;
}

export interface AccordionItemContextValue {
  contentId: string;
  disabled: boolean;
  interactionPolicy: InteractionPolicy;
  open: boolean;
  triggerId: string;
  value: string;
  toggle: () => void;
}

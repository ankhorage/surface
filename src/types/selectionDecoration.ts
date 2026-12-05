import type { GestureResponderEvent } from 'react-native';

import type { InteractionPolicy } from './interactionPolicy.js';

/*** Describes selection input and decoration applied directly to a Surface layout target. */
export interface SelectionDecoration {
  interactionPolicy?: InteractionPolicy;
  onPress?: (event: GestureResponderEvent) => void;
  selected: boolean;
}

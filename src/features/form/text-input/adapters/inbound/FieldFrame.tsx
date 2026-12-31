import { Platform, View, type ViewStyle } from 'react-native';

import { resolveFocusRingStyles } from '../../../../../internal/resolvers/index.js';
import type { FieldFrameProps } from '../../../../../types/field-frame.js';
import { useTheme } from '../../../../theme/runtime.js';
import { resolveTextInputPresentation } from '../../utils/resolveTextInputPresentation.js';

/*** Renders the shared field chrome and accessory slots around a supplied control. */
export function FieldFrame(props: FieldFrameProps) {
  const { theme } = useTheme();
  const presentation = resolveTextInputPresentation(theme, props, props.focused ?? false);

  return (
    <View
      style={[
        presentation.containerStyle,
        resolveFocusRingStyles(
          theme.semantics.border.focus,
          props.focused ?? false,
          Platform.OS === 'web',
        ),
      ]}
    >
      {renderAccessory(props.leadingAccessory, presentation.leadingAccessoryStyle)}
      {props.children}
      {renderAccessory(props.trailingAccessory, presentation.trailingAccessoryStyle)}
    </View>
  );
}

/*** Renders a present or reserved field accessory slot. */
function renderAccessory(accessory: FieldFrameProps['leadingAccessory'], style: null | ViewStyle) {
  return style ? <View style={style}>{accessory}</View> : null;
}

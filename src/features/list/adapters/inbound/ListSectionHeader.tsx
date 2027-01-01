import React from 'react';

import { View } from '../../../layout/public.js';
import { Text } from '../../../typography/public.js';

/*** Presents section titles in the shared neutral, token-spaced list presentation. */
export function ListSectionHeader({ title }: { title?: React.ReactNode }) {
  return title !== undefined ? (
    <View px="m" py="s">
      <Text emphasis="muted" variant="label" weight="semiBold">
        {title}
      </Text>
    </View>
  ) : null;
}

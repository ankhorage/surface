import { expect, test } from 'bun:test';

import type { ModalProps as ReactNativeModalProps } from 'react-native';
import { Modal as ReactNativeModal } from 'react-native';

import type { ModalProps } from '../../../../types/modal.js';

import { Modal } from './Modal.js';

const reactNativeModalProps: ReactNativeModalProps = {
  animationType: 'fade',
  onDismiss: () => undefined,
  onRequestClose: () => undefined,
  onShow: () => undefined,
  presentationStyle: 'pageSheet',
  transparent: true,
  visible: true,
};

const surfaceModalProps: ModalProps = reactNativeModalProps;
const nativeModalProps: ReactNativeModalProps = surfaceModalProps;

void nativeModalProps;

test('delegates Modal and its public props to React Native', () => {
  expect(Modal).toBe(ReactNativeModal);
});

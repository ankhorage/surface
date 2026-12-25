import { afterAll, expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import * as ReactNative from 'react-native';
import type { ColorValue, ModalProps as ReactNativeModalProps } from 'react-native';

import type { ModalProps } from '../../../../types/modal.js';
import { createTheme } from '../../../theme/application/use-cases/createTheme.js';
import { ThemeScope } from '../../../theme/runtime.js';

const originalReactNative = { ...ReactNative };
const delegated: Record<string, unknown>[] = [];

/*** Record the props React Native Modal receives. */
function RecordingModal(props: Record<string, unknown>) {
  delegated.push(props);
  return null;
}

await mock.module('react-native', () => ({ ...originalReactNative, Modal: RecordingModal }));
const { Modal } = await import('./Modal.js');

afterAll(async () => {
  await mock.module('react-native', () => originalReactNative);
});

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

void surfaceModalProps;

/*** Render one Modal and return the props it delegated. */
function renderModal(element: React.ReactElement): Record<string, unknown> {
  delegated.length = 0;
  renderToStaticMarkup(element);
  const [props] = delegated;
  if (!props) throw new Error('Modal did not render React Native Modal.');
  return props;
}

test('delegates every React Native prop and the ref unchanged without a ThemeProvider', () => {
  const ref = React.createRef<React.ComponentRef<typeof ReactNative.View>>();
  const onOrientationChange = () => undefined;
  const input = {
    ...reactNativeModalProps,
    allowSwipeDismissal: true,
    children: 'content',
    hardwareAccelerated: true,
    navigationBarTranslucent: true,
    onOrientationChange,
    ref,
    statusBarTranslucent: true,
    supportedOrientations: ['portrait' as const],
    testID: 'modal',
  };

  expect(renderModal(<Modal {...input} />)).toStrictEqual(input);
});

test('adds no backdropColor when none is given', () => {
  expect(renderModal(<Modal />)).toStrictEqual({});
});

test.each([
  'rebeccapurple',
  'background',
  0xff0000ff,
  { semantic: ['systemBackground'] },
  { resource_paths: ['?attr/colorBackground'] },
  { dynamic: { dark: 'black', light: 'white' } },
] as unknown as ColorValue[])('passes the React Native color %p through', (backdropColor) => {
  expect(renderModal(<Modal backdropColor={backdropColor} />).backdropColor).toBe(backdropColor);
});

test.each([
  {},
  { base: 'red' },
  { sm: 'red' },
  { md: 'red' },
  { lg: 'red' },
  { xl: 'red' },
  { base: 'red', md: 'blue' },
  { base: { color: 'primary', step: 500 } },
  { lg: { semantic: ['systemBackground'] } },
] as unknown as ColorValue[])('rejects the breakpoint record %p', (backdropColor) => {
  delegated.length = 0;

  expect(() => renderModal(<Modal backdropColor={backdropColor} />)).toThrow(TypeError);
  expect(delegated).toHaveLength(0);
});

test('resolves a swatch reference with its alpha against the default theme', () => {
  const hex = createTheme().colorSwatches.primary?.[700] ?? '';
  const channels = [1, 3, 5].map((at) => Number.parseInt(hex.slice(at, at + 2), 16)).join(', ');
  const paint = (alpha?: number) =>
    renderModal(<Modal backdropColor={{ color: 'primary', step: 700, alpha }} />).backdropColor;

  expect(paint()).toBe(hex);
  expect(paint(1)).toBe(hex);
  expect(paint(0.5)).toBe(`rgba(${channels}, 0.5)`);
  expect(paint(0)).toBe(`rgba(${channels}, 0)`);
});

test('resolves a swatch reference against the scoped theme', () => {
  const light = { harmony: 'monochromatic', primaryColor: '#B91C1C' } as const;
  const paint = renderModal(
    <ThemeScope themeConfig={{ light }}>
      <Modal backdropColor={{ color: 'primary', step: 500 }} />
    </ThemeScope>,
  ).backdropColor;

  expect(paint).toBe(createTheme({ ...createTheme().config, light }).colorSwatches.primary?.[500]);
  expect(paint).not.toBe(createTheme().colorSwatches.primary?.[500]);
});

test('fails on an invalid structured backdrop color instead of replacing it', () => {
  const invalidStep = { color: 'primary', step: 550 } as never;

  expect(() => renderModal(<Modal backdropColor={invalidStep} />)).toThrow('[surface]');
  expect(() =>
    renderModal(<Modal backdropColor={{ color: 'primary', step: 500, alpha: 2 }} />),
  ).toThrow(RangeError);
});

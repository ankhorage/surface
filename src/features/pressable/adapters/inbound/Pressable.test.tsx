import { afterAll, expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToString } from 'react-dom/server';
import * as ReactNativeWeb from 'react-native-web';

type RecordedPressableProps = Readonly<Record<string, unknown>>;

const recordedPressableProps: RecordedPressableProps[] = [];

await mock.module('react-native', () => ({
  ...ReactNativeWeb,
  Platform: { OS: 'web' },
  Pressable: (props: RecordedPressableProps) => {
    recordedPressableProps.push(props);
    return null;
  },
}));

afterAll(async () => {
  await mock.module('react-native', () => ReactNativeWeb);
});

const { Pressable } = await import('./Pressable');
const { ThemeProvider } = await import('../../../theme/runtime');

/*** Renders Pressable and captures the props forwarded to the native boundary. */
function renderPressable(props: React.ComponentProps<typeof Pressable>) {
  recordedPressableProps.splice(0);
  renderToString(
    <ThemeProvider>
      <Pressable {...props} />
    </ThemeProvider>,
  );
  const renderedProps = recordedPressableProps.at(0);
  if (renderedProps === undefined) throw new Error('Pressable did not render its native boundary.');
  return renderedProps;
}

/*** Resolves the native style callback for one pressed state. */
function resolveStyles(renderedProps: RecordedPressableProps, pressed: boolean) {
  const style = renderedProps.style as (state: { pressed: boolean }) => readonly unknown[];
  return style({ pressed });
}

test('applies explicit opacity feedback after caller opacity while retaining idle and focus slots', () => {
  const renderedProps = renderPressable({
    children: 'Save',
    feedback: 'opacity',
    style: { opacity: 0.2 },
  });

  expect(resolveStyles(renderedProps, false)).toEqual([
    expect.any(Object),
    { opacity: 0.2 },
    undefined,
    {},
  ]);
  expect(resolveStyles(renderedProps, true)).toEqual([
    expect.any(Object),
    { opacity: 0.2 },
    { opacity: 0.64 },
    {},
  ]);
});

test('applies explicit highlight feedback after caller background color', () => {
  const renderedProps = renderPressable({
    children: 'Save',
    feedback: 'highlight',
    style: { backgroundColor: '#222222' },
  });

  const styles = resolveStyles(renderedProps, true);
  expect(styles.at(1)).toEqual({ backgroundColor: '#222222' });
  expect(styles.at(2)).not.toEqual({ backgroundColor: '#222222' });
  expect(styles.at(3)).toEqual({});
});

test('suppresses passive feedback without changing disabled accessibility state', () => {
  const renderedProps = renderPressable({
    children: 'Preview',
    feedback: 'opacity',
    interactionPolicy: 'passive',
    onLongPress: () => undefined,
    onPress: () => undefined,
  });

  expect(renderedProps.android_ripple).toBeUndefined();
  expect(renderedProps.onLongPress).toBeUndefined();
  expect(renderedProps.onPress).toBeUndefined();
  expect(renderedProps.accessibilityState).toEqual({ disabled: false });
  expect(resolveStyles(renderedProps, true).at(2)).toBeUndefined();
});

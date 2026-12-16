import { afterEach, beforeEach, expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToString } from 'react-dom/server';
import * as ReactNativeWeb from 'react-native-web';

type RecordedViewProps = Readonly<Record<string, unknown>>;

const recordedViewProps: RecordedViewProps[] = [];

beforeEach(async () => {
  await mock.module('react-native', () => ({
    ...ReactNativeWeb,
    View: (props: RecordedViewProps) => {
      recordedViewProps.push(props);
      return null;
    },
  }));
});

afterEach(async () => {
  await mock.module('react-native', () => ReactNativeWeb);
});

const { SelectionDecoration } = await import('./SelectionDecoration');
const { View } = await import('../../../layout/public');
const { ThemeProvider } = await import('../../../theme/runtime');

/*** Renders a direct Surface target and captures its native target props. */
function renderSelectionDecoration(
  props: React.ComponentProps<typeof SelectionDecoration>,
  targetTestID: string,
) {
  recordedViewProps.splice(0);
  renderToString(
    <ThemeProvider>
      <SelectionDecoration {...props} />
    </ThemeProvider>,
  );
  const renderedProps = recordedViewProps.find((candidate) => candidate.testID === targetTestID);
  if (renderedProps === undefined)
    throw new Error('Selection decoration did not render its target.');
  return renderedProps;
}

test('applies selection input and a non-layout outline to its direct target', () => {
  const onPress = () => undefined;
  const rendered = renderSelectionDecoration(
    {
      children: <View flex={1} minHeight={0} testID="target" />,
      onPress,
      selected: true,
    },
    'target',
  );
  const styles = rendered.style as readonly Record<string, unknown>[];

  expect(rendered.testID).toBe('target');
  expect(rendered.onStartShouldSetResponder).toBeTypeOf('function');
  expect(rendered.onResponderRelease).toBe(onPress);
  expect(rendered.onResponderTerminationRequest).toBeTypeOf('function');
  expect(styles.at(-1)).toMatchObject({ outlineOffset: 0, outlineStyle: 'solid', outlineWidth: 2 });
});

test('keeps preview selection visible without claiming responder input', () => {
  const rendered = renderSelectionDecoration(
    {
      children: <View testID="preview-target" />,
      interactionPolicy: 'passive',
      onPress: () => undefined,
      selected: true,
    },
    'preview-target',
  );

  expect(rendered.onStartShouldSetResponder).toBeUndefined();
  expect(rendered.onResponderRelease).toBeUndefined();
  expect(rendered.onResponderTerminationRequest).toBeUndefined();
  expect((rendered.style as readonly Record<string, unknown>[]).at(-1)).toMatchObject({
    outlineWidth: 2,
  });
});

import { expect, mock, test } from 'bun:test';
import { Window } from 'happy-dom';
import React, { act } from 'react';

const browserWindow = new Window();
Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  Node: browserWindow.Node,
  ShadowRoot: browserWindow.ShadowRoot,
  document: browserWindow.document,
  navigator: browserWindow.navigator,
  window: browserWindow,
});

const ReactNativeWeb = await import('react-native-web');
const SafeAreaInsetsContext = React.createContext({ bottom: 16, left: 4, right: 4, top: 24 });

await mock.module('react-native', () => ReactNativeWeb);
await mock.module('react-native-safe-area-context', () => ({ SafeAreaInsetsContext }));

const { createRoot } = await import('react-dom/client');
const { View } = await import('./View');
const { ThemeProvider } = await import('../../../theme/runtime');

/*** Renders a View tree whose descendant reports an unexpected remount. */
function SafeAreaTree({
  onUnmount,
  safeArea,
}: {
  onUnmount: () => void;
  safeArea: React.ComponentProps<typeof View>['safeArea'];
}) {
  return (
    <ThemeProvider>
      <SafeAreaInsetsContext value={{ bottom: 16, left: 4, right: 4, top: 24 }}>
        <View safeArea={safeArea}>
          <UnmountProbe onUnmount={onUnmount} />
        </View>
      </SafeAreaInsetsContext>
    </ThemeProvider>
  );
}

/*** Reports unmounts while preserving a stable descendant element. */
function UnmountProbe({ onUnmount }: { onUnmount: () => void }) {
  React.useEffect(() => onUnmount, [onUnmount]);
  return <span>content</span>;
}

test('preserves descendants when safe-area selection changes', () => {
  const container = browserWindow.document.createElement('div');
  const root = createRoot(container as unknown as Element);
  let unmounts = 0;
  const onUnmount = () => {
    unmounts += 1;
  };

  try {
    act(() => root.render(<SafeAreaTree onUnmount={onUnmount} safeArea={false} />));
    act(() => root.render(<SafeAreaTree onUnmount={onUnmount} safeArea={['top']} />));

    expect(container.textContent).toBe('content');
    expect(unmounts).toBe(0);
  } finally {
    act(() => root.unmount());
  }

  expect(unmounts).toBe(1);
});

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
const SafeAreaInsetsContext = React.createContext<{
  bottom: number;
  left: number;
  right: number;
  top: number;
} | null>(null);
await mock.module('react-native', () => ReactNativeWeb);
await mock.module('react-native-safe-area-context', () => ({ SafeAreaInsetsContext }));

const { createRoot } = await import('react-dom/client');
const { SafeAreaInsetsContext: SurfaceSafeAreaInsetsContext } =
  await import('./SafeAreaInsetsContext');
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
      <SurfaceSafeAreaInsetsContext value={{ bottom: 16, left: 4, right: 4, top: 24 }}>
        <View safeArea={safeArea}>
          <UnmountProbe onUnmount={onUnmount} />
        </View>
      </SurfaceSafeAreaInsetsContext>
    </ThemeProvider>
  );
}

/*** Renders nested safe-area Views with an optional host-provided inset context. */
function SafeAreaPaddingTree({
  hostInsets,
}: {
  hostInsets?: { bottom: number; left: number; right: number; top: number };
}) {
  const content = (
    <View safeArea={['top']} testID="safe-area-parent">
      <View safeArea={['top']} testID="safe-area-child" />
    </View>
  );

  return (
    <ThemeProvider>
      {hostInsets === undefined ? (
        content
      ) : (
        <SurfaceSafeAreaInsetsContext value={hostInsets}>{content}</SurfaceSafeAreaInsetsContext>
      )}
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

test('uses the SafeAreaProvider context rather than a private Surface context', () => {
  expect(SurfaceSafeAreaInsetsContext).toBe(SafeAreaInsetsContext);
});

test('applies host insets through View once per edge and falls back to zero without a host', () => {
  const container = browserWindow.document.createElement('div');
  const root = createRoot(container as unknown as Element);

  try {
    act(() => root.render(<SafeAreaPaddingTree />));

    expect(resolvePadding(container, 'safe-area-parent')).toBe('');
    expect(resolvePadding(container, 'safe-area-child')).toBe('');

    act(() =>
      root.render(<SafeAreaPaddingTree hostInsets={{ bottom: 16, left: 4, right: 4, top: 24 }} />),
    );

    expect(resolvePadding(container, 'safe-area-parent')).toBe('24px');
    expect(resolvePadding(container, 'safe-area-child')).toBe('');
  } finally {
    act(() => root.unmount());
  }
});

/*** Reads the browser-visible top padding emitted by the actual React Native Web View. */
function resolvePadding(container: unknown, testID: string) {
  const element = (container as { querySelector: (selector: string) => unknown }).querySelector(
    `[data-testid="${testID}"]`,
  );
  if (element === null || typeof element !== 'object' || !('style' in element)) {
    throw new Error(`Missing ${testID}.`);
  }
  return (element.style as { paddingTop: string }).paddingTop;
}

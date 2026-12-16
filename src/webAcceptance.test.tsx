import { expect, mock, test } from 'bun:test';

import type { Window } from 'happy-dom';
import React, { act } from 'react';
import { renderToString } from 'react-dom/server';

const browserWindow = (
  globalThis as typeof globalThis & {
    __surfaceReactNativeWebWindow: Window;
  }
).__surfaceReactNativeWebWindow;
Object.assign(globalThis, {
  IS_REACT_ACT_ENVIRONMENT: true,
  Node: browserWindow.Node,
  ShadowRoot: browserWindow.ShadowRoot,
  document: browserWindow.document,
  navigator: browserWindow.navigator,
  window: browserWindow,
});

const ReactNativeWeb = await import('react-native-web');
const SafeAreaInsetsContext = React.createContext({ bottom: 0, left: 0, right: 0, top: 0 });

await mock.module('react-native', () => ReactNativeWeb);
await mock.module('react-native-safe-area-context', () => ({ SafeAreaInsetsContext }));

const scrollContentStyle = { padding: 4 };
const clippedRootStyle = { height: 12, overflow: 'hidden' as const };

const { Grid, ReactNativeWebStyleSheet, ScrollView, View } =
  await import('./features/layout/public');
const { KeyboardAvoidingView } = await import('./features/keyboard-avoiding-view/public');
const { Show, useBreakpoint } = await import('./core/responsive');
const { OverlayProvider } = await import('./internal/overlay/OverlayProvider');
const { OverlayProvider: WebOverlayProvider } =
  await import('./internal/overlay/OverlayProvider.web');
const { Portal } = await import('./internal/overlay/Portal');
const { ThemeProvider } = await import('./features/theme/runtime');

function ResponsiveAcceptanceTree() {
  return (
    <ThemeProvider>
      <View maxWidth={{ base: 640, md: 960 }} px={{ base: 12, md: 24 }} testID="container">
        <ScrollView contentContainerStyle={scrollContentStyle} testID="scroll-view">
          <Grid cols={{ base: 1, md: 2 }} gap={{ base: 8, md: 16 }} testID="grid">
            <ReactNativeWeb.View testID="grid-first" />
            <ReactNativeWeb.View testID="grid-second" />
          </Grid>
          <Show
            fallback={
              <ReactNativeWeb.View testID="mobile-branch">
                <ReactNativeWeb.Text>static-fallback</ReactNativeWeb.Text>
              </ReactNativeWeb.View>
            }
            when={{ base: false, md: true }}
          >
            <ReactNativeWeb.Text testID="desktop-branch">wide-content</ReactNativeWeb.Text>
          </Show>
        </ScrollView>
      </View>
      <BreakpointProbe />
    </ThemeProvider>
  );
}

function BreakpointProbe() {
  return <ReactNativeWeb.Text testID="breakpoint-probe">{useBreakpoint()}</ReactNativeWeb.Text>;
}

function SsrLayoutTree() {
  return (
    <>
      <ThemeProvider>
        <View align="center" flex={1} justify="center" testID="ssr-layout" />
      </ThemeProvider>
      <ReactNativeWebStyleSheet />
    </>
  );
}

function OverlayPortalAcceptanceTree() {
  return (
    <ReactNativeWeb.View style={clippedRootStyle} testID="clipped-root">
      <WebOverlayProvider>
        <Portal layer="popover">
          <ReactNativeWeb.View testID="portaled-overlay" />
        </Portal>
      </WebOverlayProvider>
    </ReactNativeWeb.View>
  );
}

test('RN Web 0.21 preserves SSR responsive structure during desktop hydration', async () => {
  act(() => setViewportWidth(0));
  const markup = renderToString(<ResponsiveAcceptanceTree />);

  expect(markup).toContain('data-testid="container"');
  expect(markup).toContain('data-testid="scroll-view"');
  expect(markup).toContain('data-testid="grid"');
  expect(markup).toContain('base');
  expect(markup).toContain('static-fallback');
  expect(markup).not.toContain('wide-content');

  act(() => setViewportWidth(1440));
  const container = browserWindow.document.createElement('div');
  container.innerHTML = markup;
  browserWindow.document.body.append(container);
  const hydrationErrors: string[] = [];
  const originalError = console.error;
  console.error = (...values: unknown[]) => {
    hydrationErrors.push(values.map(String).join(' '));
  };

  try {
    const { hydrateRoot } = await import('react-dom/client');
    const root = hydrateRoot(container as unknown as Element, <ResponsiveAcceptanceTree />);

    expect(container.querySelector('[data-testid="mobile-branch"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="desktop-branch"]')).toBeNull();
    expect(container.querySelector('[data-testid="breakpoint-probe"]')?.textContent).toBe('base');
    await act(async () => Promise.resolve());

    expect(container.querySelector('[data-testid="container"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="scroll-view"]')).not.toBeNull();
    expect(container.querySelectorAll('[data-testid^="grid-"]')).toHaveLength(2);
    expect(container.querySelector('[data-testid="mobile-branch"]')).toBeNull();
    expect(container.querySelector('[data-testid="desktop-branch"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="breakpoint-probe"]')?.textContent).toBe('xl');
    expect(hydrationErrors).toEqual([]);

    act(() => root.unmount());
  } finally {
    console.error = originalError;
    container.remove();
  }
});

test('RN Web preserves its server stylesheet through Surface View hydration', async () => {
  const markup = renderToString(<SsrLayoutTree />);
  const stylesheet = (
    ReactNativeWeb as unknown as typeof ReactNativeWeb & {
      StyleSheet: { getSheet: () => { id: string; textContent: string } };
    }
  ).StyleSheet.getSheet();

  expect(markup).toContain(`id="${stylesheet.id}"`);
  expect(markup).toContain(stylesheet.textContent);
  expect(markup).toContain('data-testid="ssr-layout"');
  expect(stylesheet.textContent).toContain('.css-view-g5y9jx');

  const container = browserWindow.document.createElement('div');
  container.innerHTML = markup;
  browserWindow.document.body.append(container);
  const hydrationErrors: string[] = [];
  const originalError = console.error;
  console.error = (...values: unknown[]) => {
    hydrationErrors.push(values.map(String).join(' '));
  };

  try {
    const { hydrateRoot } = await import('react-dom/client');
    const root = hydrateRoot(container as unknown as Element, <SsrLayoutTree />);
    await act(async () => Promise.resolve());

    const stylesheets = container.querySelectorAll(`style#${stylesheet.id}`);
    expect(stylesheets).toHaveLength(1);
    expect(stylesheets[0]?.textContent).toBe(stylesheet.textContent);
    expect(hydrationErrors).toEqual([]);

    act(() => root.unmount());
  } finally {
    console.error = originalError;
    container.remove();
  }
});

test('RN Web 0.21 keeps the server responsive structure at a narrow viewport', async () => {
  act(() => setViewportWidth(0));
  const markup = renderToString(<ResponsiveAcceptanceTree />);
  act(() => setViewportWidth(375));
  const container = browserWindow.document.createElement('div');
  container.innerHTML = markup;
  browserWindow.document.body.append(container);
  const hydrationErrors: string[] = [];
  const originalError = console.error;
  console.error = (...values: unknown[]) => {
    hydrationErrors.push(values.map(String).join(' '));
  };

  try {
    const { hydrateRoot } = await import('react-dom/client');
    const root = hydrateRoot(container as unknown as Element, <ResponsiveAcceptanceTree />);
    await act(async () => Promise.resolve());

    expect(container.querySelector('[data-testid="mobile-branch"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="desktop-branch"]')).toBeNull();
    expect(container.querySelector('[data-testid="breakpoint-probe"]')?.textContent).toBe('base');
    expect(container.querySelectorAll('[data-testid^="grid-"]')).toHaveLength(2);
    expect(hydrationErrors).toEqual([]);

    act(() => root.unmount());
  } finally {
    console.error = originalError;
    container.remove();
  }
});

function setViewportWidth(width: number) {
  Object.defineProperty(browserWindow.document.documentElement, 'clientWidth', {
    configurable: true,
    value: width,
  });
  browserWindow.dispatchEvent(new browserWindow.Event('resize'));
}

test('RN Web 0.21 compiles box-none overlay pointer events into a hit-test-safe class', () => {
  const markup = renderToString(
    <OverlayProvider>
      <ReactNativeWeb.View testID="interactive-content" />
    </OverlayProvider>,
  );

  expect(markup).toContain('data-testid="interactive-content"');
  expect(markup).toContain('r-pointerEvents-');
});

test('RN Web portals shared overlays outside clipped provider roots after hydration', async () => {
  const markup = renderToString(<OverlayPortalAcceptanceTree />);
  const container = browserWindow.document.createElement('div');
  container.innerHTML = markup;
  browserWindow.document.body.append(container);
  const hydrationErrors: string[] = [];
  const originalError = console.error;
  console.error = (...values: unknown[]) => {
    hydrationErrors.push(values.map(String).join(' '));
  };

  try {
    const { hydrateRoot } = await import('react-dom/client');
    const root = hydrateRoot(container as unknown as Element, <OverlayPortalAcceptanceTree />);
    await act(async () => Promise.resolve());

    expect(container.querySelector('[data-testid="clipped-root"]')).not.toBeNull();
    expect(container.querySelector('[data-testid="portaled-overlay"]')).toBeNull();
    expect(
      browserWindow.document.body.querySelector('[data-testid="portaled-overlay"]'),
    ).not.toBeNull();
    expect(hydrationErrors).toEqual([]);

    act(() => root.unmount());
  } finally {
    console.error = originalError;
    container.remove();
  }
});

test('RN Web 0.21 renders keyboard-safe content through the Surface layout boundary', () => {
  const markup = renderToString(
    <KeyboardAvoidingView
      enabled
      behavior="padding"
      keyboardVerticalOffset={24}
      testID="keyboard-safe"
    >
      <ReactNativeWeb.Text>Keyboard-safe content</ReactNativeWeb.Text>
    </KeyboardAvoidingView>,
  );

  expect(markup).toContain('data-testid="keyboard-safe"');
  expect(markup).toContain('Keyboard-safe content');
});

test('RN Web renders controlled refresh state without simulating a native pull gesture', () => {
  const refreshSignals: undefined[] = [];
  const markup = renderToString(
    <ThemeProvider>
      <ScrollView
        refreshing
        testID="refreshable-scroll-view"
        onRefresh={() => refreshSignals.push(undefined)}
      >
        <ReactNativeWeb.Text>refreshable content</ReactNativeWeb.Text>
      </ScrollView>
    </ThemeProvider>,
  );

  expect(markup).toContain('data-testid="refreshable-scroll-view"');
  expect(markup).toContain('refreshable content');
  expect(refreshSignals).toEqual([]);
});

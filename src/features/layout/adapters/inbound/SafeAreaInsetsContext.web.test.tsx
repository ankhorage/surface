import { expect, mock, test } from 'bun:test';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const hostSafeAreaInsetsContext = React.createContext<{
  bottom: number;
  left: number;
  right: number;
  top: number;
} | null>(null);

await mock.module('react-native-safe-area-context', () => ({
  SafeAreaInsetsContext: hostSafeAreaInsetsContext,
}));

const { SafeAreaInsetsContext } = await import('./SafeAreaInsetsContext.web');

test('shares the host safe-area context identity on web', () => {
  expect(SafeAreaInsetsContext).toBe(hostSafeAreaInsetsContext);
});

test('receives host insets and keeps a zero fallback without a provider', () => {
  const Probe = () => <>{React.use(SafeAreaInsetsContext)?.top ?? 0}</>;

  expect(
    renderToStaticMarkup(
      <SafeAreaInsetsContext value={{ bottom: 16, left: 4, right: 4, top: 24 }}>
        <Probe />
      </SafeAreaInsetsContext>,
    ),
  ).toBe('24');
  expect(renderToStaticMarkup(<Probe />)).toBe('0');
});

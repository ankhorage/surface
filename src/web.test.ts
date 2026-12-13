import { readFileSync } from 'node:fs';

import { expect, test } from 'bun:test';
import React from 'react';
import { renderToString } from 'react-dom/server';

import type * as WebApi from './web.js';
import type { BottomSheetContentMode, BottomSheetPresentOptions } from './web.js';

test('routes the dedicated web facade through the public Surface API', () => {
  const webFacade = readFileSync(new URL('./web.ts', import.meta.url), 'utf8');

  expect(webFacade).toContain("export * from './index.js';");
  expect(webFacade).toContain("export { Popover } from './features/popover/browser.js';");
});

test('shares every context owner with individual compiled entrypoints', () => {
  const webFacade = readFileSync(new URL('../web-dist/web.js', import.meta.url), 'utf8');
  const bottomSheetFacade = readFileSync(
    new URL('../web-dist/bottom-sheet.js', import.meta.url),
    'utf8',
  );
  const authoringControlsFacade = readFileSync(
    new URL('../web-dist/authoring-controls.js', import.meta.url),
    'utf8',
  );
  const viewEntrypoint = readFileSync(new URL('../web-dist/view.js', import.meta.url), 'utf8');

  const contextOwners = [
    '../dist/features/theme/adapters/inbound/ThemeRuntimeContext.js',
    '../dist/core/responsive/ResponsiveContext.js',
    '../dist/features/font/adapters/inbound/FontRuntimeContext.js',
    '../dist/features/background/adapters/inbound/GradientRendererContext.js',
    '../dist/features/toast/composition/ToastContext.js',
    '../dist/features/bottom-sheet/BottomSheetContext.js',
    '../dist/features/layout/adapters/inbound/SafeAreaEdgesContext.js',
    '../dist/internal/overlay/useOverlayStack.js',
  ];

  for (const contextOwner of contextOwners) {
    expect(webFacade).toContain(`from "${contextOwner}"`);
  }
  expect(bottomSheetFacade).toContain('from "../dist/features/bottom-sheet/BottomSheetContext.js"');

  const safeAreaInsetsContext =
    '../dist/features/layout/adapters/inbound/SafeAreaInsetsContext.web.js';
  for (const facade of [webFacade, authoringControlsFacade, viewEntrypoint]) {
    expect(facade).toContain(`from "${safeAreaInsetsContext}"`);
  }
});

test('keeps ResponsiveProvider in the browser bundle while sharing its context owner', () => {
  const webFacade = readFileSync(new URL('../web-dist/web.js', import.meta.url), 'utf8');

  expect(webFacade).toContain('from "../dist/core/responsive/ResponsiveContext.js"');
  expect(webFacade).not.toContain('from "../dist/core/responsive/ResponsiveProvider.js"');
  expect(webFacade).toContain('useSyncExternalStore');
});

test('exports the canonical SSR-safe bottom-sheet boundary through the web facade', async () => {
  const webApi = (await import('../web-dist/web.js')) as typeof WebApi;
  const {
    BottomSheetFlatList,
    BottomSheetProvider,
    BottomSheetScrollView,
    BottomSheetSectionList,
    BottomSheetView,
    BottomSheetVirtualizedList,
    useBottomSheet,
  } = webApi;
  const contentMode: BottomSheetContentMode = 'direct';
  const options: BottomSheetPresentOptions = { content: 'Sheet', snapPoints: ['50%'] };
  const markup = renderToString(
    React.createElement(
      BottomSheetProvider,
      undefined,
      React.createElement(BottomSheetView, { testID: 'sheet-content' }),
    ),
  );

  expect(contentMode).toBe('direct');
  expect(options.snapPoints).toEqual(['50%']);
  expect(markup).toContain('data-testid="sheet-content"');
  expect(BottomSheetFlatList).toBeDefined();
  expect(BottomSheetScrollView).toBeDefined();
  expect(BottomSheetSectionList).toBeDefined();
  expect(BottomSheetVirtualizedList).toBeDefined();
  expect(useBottomSheet).toBeDefined();
});

test('server-renders the deterministic ResponsiveProvider fallback through the browser facade', async () => {
  const webApi = (await import('../web-dist/web.js')) as typeof WebApi;
  const markup = renderToString(
    React.createElement(
      webApi.ResponsiveProvider,
      undefined,
      React.createElement(webApi.Show, {
        children: 'visible',
        fallback: 'server fallback',
        when: { sm: true },
      }),
    ),
  );

  expect(markup).toBe('server fallback');
});

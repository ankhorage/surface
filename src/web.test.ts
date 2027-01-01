import { expect, test } from 'bun:test';
import { readdirSync, readFileSync } from 'node:fs';

import React from 'react';
import { renderToString } from 'react-dom/server';

import type * as WebApi from './web.js';
import type { BottomSheetContentMode, BottomSheetPresentOptions } from './web.js';

test('routes the dedicated web facade through the public Surface API', () => {
  const webFacade = readFileSync(new URL('./web.ts', import.meta.url), 'utf8');

  expect(webFacade).toContain("export * from './index.js';");
  expect(webFacade).toContain("export { Popover } from './features/popover/browser.js';");
});

test('shares every context owner with the aggregate compiled entrypoint', () => {
  const webFacade = readFileSync(new URL('../web-dist/web.js', import.meta.url), 'utf8');
  const bottomSheetFacade = readFileSync(
    new URL('../web-dist/bottom-sheet.js', import.meta.url),
    'utf8',
  );
  const buttonEntrypoint = readFileSync(new URL('../web-dist/button.js', import.meta.url), 'utf8');
  const themeProviderEntrypoint = readFileSync(
    new URL('../web-dist/theme-provider.js', import.meta.url),
    'utf8',
  );
  const safeAreaEdgesContext = readFileSync(
    new URL('../web-dist/SafeAreaEdgesContext.js', import.meta.url),
    'utf8',
  );
  const contextOwners = [
    '../dist/features/theme/adapters/inbound/ThemeRuntimeContext.js',
    '../dist/core/responsive/ResponsiveContext.js',
    '../dist/features/font/adapters/inbound/FontRuntimeContext.js',
    '../dist/features/background/adapters/inbound/GradientRendererContext.js',
    '../dist/features/toast/composition/ToastContext.js',
    '../dist/features/bottom-sheet/BottomSheetContext.js',
    '../dist/features/accordion/adapters/inbound/AccordionContext.js',
    '../dist/features/accordion/adapters/inbound/AccordionItemContext.js',
    '../dist/features/tabs/composition/TabsContext.js',
    '../dist/internal/overlay/useOverlayStack.js',
  ];

  for (const contextOwner of contextOwners) {
    expect(webFacade).toContain(`from "${contextOwner}"`);
  }
  expect(bottomSheetFacade).toContain('from "../dist/features/bottom-sheet/BottomSheetContext.js"');
  expect(buttonEntrypoint).toContain(
    'from "../dist/features/theme/adapters/inbound/ThemeRuntimeContext.js"',
  );
  expect(themeProviderEntrypoint).toContain(
    'from "../dist/features/theme/adapters/inbound/ThemeRuntimeContext.js"',
  );
  const browserArtifacts = readdirSync(new URL('../web-dist/', import.meta.url))
    .filter((file) => file.endsWith('.js') && file !== 'SafeAreaEdgesContext.js')
    .map((file) => readFileSync(new URL(`../web-dist/${file}`, import.meta.url), 'utf8'));

  for (const artifact of browserArtifacts.filter((artifact) =>
    artifact.includes('SafeAreaEdgesContext'),
  )) {
    expect(artifact).toContain('from "./SafeAreaEdgesContext.js"');
  }
  for (const artifact of browserArtifacts) {
    expect(artifact).not.toContain('react-native-safe-area-context');
  }
  expect(safeAreaEdgesContext).toContain('createContext');
});

test('shares compound-component contexts with their individual compiled entrypoints', () => {
  const artifactContextOwners = [
    ['accordion', 'features/accordion/adapters/inbound/AccordionContext'],
    ['accordion-item', 'features/accordion/adapters/inbound/AccordionContext'],
    ['accordion-item', 'features/accordion/adapters/inbound/AccordionItemContext'],
    ['accordion-content', 'features/accordion/adapters/inbound/AccordionItemContext'],
    ['accordion-trigger', 'features/accordion/adapters/inbound/AccordionItemContext'],
    ['tabs', 'features/tabs/composition/TabsContext'],
    ['tab', 'features/tabs/composition/TabsContext'],
    ['tab-list', 'features/tabs/composition/TabsContext'],
    ['tab-panel', 'features/tabs/composition/TabsContext'],
  ] as const;

  for (const [entrypoint, contextOwner] of artifactContextOwners) {
    const artifact = readFileSync(new URL(`../web-dist/${entrypoint}.js`, import.meta.url), 'utf8');

    expect(artifact).toContain(`from "../dist/${contextOwner}.js"`);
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
    BottomSheet,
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
  const embeddedMarkup = renderToString(
    React.createElement(
      webApi.ResponsiveProvider,
      undefined,
      React.createElement(BottomSheet, {
        children: React.createElement(webApi.Text, undefined, 'Embedded sheet'),
        snapPoints: ['50%'],
      }),
    ),
  );
  expect(embeddedMarkup).toContain('Embedded sheet');
  expect(embeddedMarkup).not.toContain('Close bottom sheet');
  expect(BottomSheet).toBeDefined();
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

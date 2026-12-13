import { readFileSync } from 'node:fs';

import { expect, test } from 'bun:test';

const packageJson = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
) as { exports: Record<string, Record<string, string>> };

const individualComponentEntrypoints = [
  'accordion',
  'accordion-content',
  'accordion-item',
  'accordion-trigger',
  'app-bar',
  'badge',
  'bottom-sheet-provider',
  'bottom-sheet-view',
  'bottom-sheet-scroll-view',
  'bottom-sheet-flat-list',
  'bottom-sheet-section-list',
  'bottom-sheet-virtualized-list',
  'button',
  'icon-button',
  'card',
  'checkbox',
  'field',
  'radio',
  'switch',
  'text-input',
  'font-provider',
  'gradient-renderer-provider',
  'icon',
  'image',
  'keyboard-avoiding-view',
  'divider',
  'grid',
  'scroll-view',
  'list',
  'list-item',
  'modal',
  'popover',
  'popover-menu',
  'pressable',
  'react-native-web-style-sheet',
  'responsive-provider',
  'selection-decoration',
  'show',
  'surface',
  'tab',
  'tab-list',
  'tab-panel',
  'tabs',
  'text',
  'heading',
  'theme-provider',
  'theme-scope',
  'toast',
  'toast-provider',
  'tooltip',
] as const;

test('exposes each public UI component through one direct canonical facade', () => {
  for (const entrypoint of individualComponentEntrypoints) {
    const exportDefinition = packageJson.exports[`./${entrypoint}`];

    if (exportDefinition === undefined)
      throw new Error(`Missing ${entrypoint} component entrypoint.`);

    expect(exportDefinition.types).toBe(`./dist/${entrypoint}.d.ts`);
    expect(exportDefinition['react-native']).toBe(`./dist/${entrypoint}.js`);
    expect(exportDefinition.import).toBe(`./dist/${entrypoint}.js`);
    expect(exportDefinition.default).toBe(`./dist/${entrypoint}.js`);
    expect(exportDefinition.import).not.toContain('index.js');
  }
});

test('routes the View browser entrypoint through the SSR-safe compiled boundary', () => {
  expect(packageJson.exports['./view']).toEqual({
    'react-native': './dist/view.js',
    browser: './web-dist/view.js',
    default: './web-dist/view.js',
    import: './web-dist/view.js',
    types: './dist/view.d.ts',
  });
});

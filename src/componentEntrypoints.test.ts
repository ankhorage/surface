import { expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

const packageJson = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
) as { exports: Record<string, Record<string, string>> };

const individualComponentEntrypoints = [
  'accordion',
  'accordion-content',
  'accordion-item',
  'accordion-trigger',
  'app-bar',
  'absolute-view',
  'badge',
  'bottom-sheet-provider',
  'bottom-sheet-view',
  'bottom-sheet-scroll-view',
  'bottom-sheet-flat-list',
  'bottom-sheet-section-list',
  'bottom-sheet-virtualized-list',
  'button',
  'menu-button',
  'split-button',
  'icon-button',
  'card',
  'checkbox',
  'field',
  'radio-button',
  'switch',
  'text-input',
  'font-provider',
  'runtime-font-glyph',
  'gradient-renderer-provider',
  'geometry-hooks',
  'icon',
  'image',
  'keyboard-avoiding-view',
  'divider',
  'grid',
  'scroll-view',
  'view',
  'list',
  'list-item',
  'modal',
  'popover',
  'popover-menu',
  'pressable',
  'react-native-web-style-sheet',
  'responsive-provider',
  'use-breakpoint',
  'use-escape-layer',
  'use-responsive-runtime',
  'resolve-responsive',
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
  'use-theme',
  'toast',
  'toast-provider',
  'use-toast',
  'tooltip',
] as const;

test('exposes each public UI component through one direct canonical facade', () => {
  for (const entrypoint of individualComponentEntrypoints) {
    const exportDefinition = packageJson.exports[`./${entrypoint}`];

    if (exportDefinition === undefined)
      throw new Error(`Missing ${entrypoint} component entrypoint.`);

    expect(exportDefinition.types).toBe(`./dist/${entrypoint}.d.ts`);
    expect(exportDefinition['react-native']).toBe(`./dist/${entrypoint}.js`);
    expect(exportDefinition.browser).toBe(`./web-dist/${entrypoint}.js`);
    expect(exportDefinition.import).toBe(`./web-dist/${entrypoint}.js`);
    expect(exportDefinition.default).toBe(`./web-dist/${entrypoint}.js`);
    expect(exportDefinition.import).not.toContain('index.js');
  }
});

test('emits direct SSR-safe web artifacts without the aggregate facade', async () => {
  for (const entrypoint of individualComponentEntrypoints) {
    const artifact = await Bun.file(`web-dist/${entrypoint}.js`).text();

    expect(artifact).not.toContain('../dist/index.js');
    expect(artifact).not.toContain('./web.js');
  }
});

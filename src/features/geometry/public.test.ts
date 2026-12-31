import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

import * as geometry from './public';

describe('public geometry module graph', () => {
  test('loads no external runtime module, including React and React Native', () => {
    const transpiler = new Bun.Transpiler({ loader: 'ts' });
    const visited = new Set<string>();
    const external = new Set<string>();
    const visit = (url: URL): void => {
      if (visited.has(url.href)) return;
      visited.add(url.href);
      for (const { path } of transpiler.scanImports(readFileSync(url, 'utf8'))) {
        if (path.startsWith('.')) visit(new URL(path.replace(/(\.js)?$/, '.ts'), url));
        else external.add(path);
      }
    };
    visit(new URL('./public.ts', import.meta.url));

    expect(visited.size).toBeGreaterThan(1);
    expect([...external]).toEqual([]);
  });
});

describe('public geometry subpath', () => {
  test('exposes only the canonical resolvers through the published specifier', async () => {
    const published = await import('@ankhorage/surface/geometry');

    expect(Object.keys(published).sort()).toEqual(Object.keys(geometry).sort());
    expect(Object.keys(published).sort()).toEqual([
      'resolveControlSize',
      'resolveDensityRecipe',
      'resolveIconSize',
      'resolveInteractionTarget',
      'resolvePageGutter',
    ]);
  });
});

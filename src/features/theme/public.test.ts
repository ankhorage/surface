import { describe, expect, test } from 'bun:test';
import { readFileSync } from 'node:fs';

import {
  createTheme,
  isSwatchReference,
  resolveSurfaceColor,
  resolveTextColor,
  type SurfaceColor,
  type SurfaceEmphasis,
  type SurfaceTheme,
} from './public';

describe('public theme module graph', () => {
  test('keeps React Native out of the public type and runtime graph', () => {
    const visited = new Set<string>();
    const specifiers = new Set<string>();
    const visit = (url: URL): void => {
      if (visited.has(url.href)) return;
      visited.add(url.href);
      for (const [, specifier = ''] of readFileSync(url, 'utf8').matchAll(/from '([^']+)'/g)) {
        if (specifier.startsWith('.')) visit(new URL(specifier.replace(/(\.js)?$/, '.ts'), url));
        else specifiers.add(specifier);
      }
    };
    visit(new URL('./public.ts', import.meta.url));

    expect([...specifiers].filter((name) => name.startsWith('react-native'))).toEqual([]);
  });
});

describe('public theme subpath', () => {
  test('resolves a complete theme through the pure owner entrypoint', () => {
    const theme: SurfaceTheme = createTheme();

    expect(theme.colorDiagnostics.generated.swatches).toBe(theme.swatches);
    expect(theme.semantics.selection.background).toBeDefined();
  });

  test('exports the canonical semantic color resolvers with their public inputs', () => {
    const theme = createTheme();
    const color: SurfaceColor = 'primary';
    const emphasis: SurfaceEmphasis = 'inverse';

    expect(resolveSurfaceColor(theme, color)).toBe(theme.semantics.action.primary);
    expect(resolveTextColor(theme, emphasis, color)).toBe(
      theme.semantics.action.primary.onSolidText,
    );
  });

  test('exports the swatch reference guard', () => {
    expect(isSwatchReference({ color: 'primary', step: 500, alpha: 0 })).toBe(true);
    expect(isSwatchReference({ color: 'primary', step: 550 })).toBe(false);
  });

  test('keeps React and React Native outside the public module graph root', () => {
    const source = readFileSync(new URL('./public.ts', import.meta.url), 'utf8');

    expect(source).not.toContain('ThemeContext');
    expect(source).not.toMatch(/from ['"]react(?:-native)?['"]/);
    expect(source).toContain(
      "export { createTheme } from './application/use-cases/createTheme.js';",
    );
  });

  test('imports and executes through the package subpath in plain Bun', async () => {
    const script = [
      "import { createTheme, resolveTextColor } from '@ankhorage/surface/theme';",
      'const theme = createTheme();',
      "process.stdout.write(`${theme.config.id}:${resolveTextColor(theme, 'muted')}`);",
    ].join('\n');
    const subprocess = Bun.spawn({
      cmd: [process.execPath, '-e', script],
      stdout: 'pipe',
      stderr: 'pipe',
    });
    const [stdout, stderr, exitCode] = await Promise.all([
      new Response(subprocess.stdout).text(),
      new Response(subprocess.stderr).text(),
      subprocess.exited,
    ]);

    expect(exitCode, stderr).toBe(0);
    expect(stdout).toBe(`default:${createTheme().semantics.content.muted}`);
  });
});

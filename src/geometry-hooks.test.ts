import { describe, expect, test } from 'bun:test';

import { useInteractionTarget } from './core/interaction/useInteractionTarget';
import { useContainerBreakpoint } from './core/responsive/useContainerBreakpoint';
import * as hooks from './geometry-hooks';

describe('public geometry hooks subpath', () => {
  test('exposes exactly the canonical hooks', () => {
    expect({ ...hooks }).toEqual({ useContainerBreakpoint, useInteractionTarget });
  });

  test('bundles no private responsive context into the web entrypoint', async () => {
    const artifact = await Bun.file('web-dist/geometry-hooks.js').text();

    expect(artifact).not.toContain('createContext');
    expect(artifact).not.toMatch(/from\s+['"]react-native['"]/u);
  });
});

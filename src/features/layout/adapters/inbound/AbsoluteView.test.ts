import { expect, test } from 'bun:test';

test('AbsoluteView retains parent-relative placements and interaction policy', async () => {
  const source = await Bun.file(new URL('./AbsoluteView.tsx', import.meta.url)).text();
  expect(source).toContain("placement = 'fill'");
  expect(source).toContain(
    "interactionPolicy === 'passive' ? 'none' : blocking ? 'auto' : 'box-none'",
  );
  expect(source).toContain("position: 'absolute'");
  for (const placement of [
    'fill',
    'center',
    'top',
    'bottom',
    'top-left',
    'top-right',
    'bottom-left',
    'bottom-right',
  ])
    expect(source).toContain(`case '${placement}'`);
});

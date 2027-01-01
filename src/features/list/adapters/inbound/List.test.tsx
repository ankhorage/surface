import { expect, mock, test } from 'bun:test';

import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

await mock.module('react-native-svg', () => ({ SvgUri: () => null }));

const { List } = await import('../../../../list.js');
const { ListItem } = await import('../../../../list-item.js');
const { Pressable } = await import('../../../pressable/public.js');
const { ThemeProvider } = await import('../../../theme/runtime.js');
const { Text } = await import('../../../typography/public.js');

const items = [
  { id: 'b', title: 'Second' },
  { id: 'a', title: 'First' },
  { id: 'c', title: 'Third' },
];

test('embedded rows use one ordered list without creating a scrolling viewport', () => {
  const markup = renderToStaticMarkup(
    <ThemeProvider>
      <List
        footer={<Text>Footer</Text>}
        header={<Text>Header</Text>}
        items={items}
        keyExtractor={(item) => item.id}
        renderItem={(item) => <ListItem title={item.title} />}
        showSeparators
        scrollEnabled={false}
        testID="embedded"
      />
    </ThemeProvider>,
  );

  expect(markup).toContain('data-testid="embedded"');
  expect(markup.indexOf('Header')).toBeLessThan(markup.indexOf('Second'));
  expect(markup.indexOf('Second')).toBeLessThan(markup.indexOf('First'));
  expect(markup.indexOf('First')).toBeLessThan(markup.indexOf('Third'));
  expect(markup.indexOf('Third')).toBeLessThan(markup.indexOf('Footer'));
  expect(markup).not.toContain('overflow-y:auto');
});

test('lists retain authored children and expose empty content without a viewport', () => {
  const markup = renderToStaticMarkup(
    <ThemeProvider>
      <List empty={<Text>Empty</Text>} />
      <List>
        <ListItem title="Account" />
      </List>
    </ThemeProvider>,
  );

  expect(markup).toContain('Empty');
  expect(markup).toContain('Account');
});

test('sections preserve declared group order and item order', () => {
  const markup = renderToStaticMarkup(
    <ThemeProvider>
      <List
        keyExtractor={(item) => item.id}
        renderItem={(item) => <ListItem title={item.title} />}
        scrollEnabled={false}
        sections={[
          { key: 'general', title: 'General', data: items.slice(0, 2) },
          { key: 'privacy', title: 'Privacy', data: items.slice(2) },
        ]}
      />
    </ThemeProvider>,
  );

  expect(markup.indexOf('General')).toBeLessThan(markup.indexOf('Second'));
  expect(markup.indexOf('Second')).toBeLessThan(markup.indexOf('First'));
  expect(markup.indexOf('First')).toBeLessThan(markup.indexOf('Privacy'));
  expect(markup.indexOf('Privacy')).toBeLessThan(markup.indexOf('Third'));
});

test('scrollable data uses a native-backed list honoring initial render count', () => {
  const markup = renderToStaticMarkup(
    <ThemeProvider>
      <List
        initialNumToRender={1}
        items={items}
        keyExtractor={(item) => item.id}
        renderItem={(item) => <ListItem title={item.title} />}
        testID="virtual-list"
      />
    </ThemeProvider>,
  );

  expect(markup).toContain('Second');
  expect(markup).not.toContain('Third');
});

test('scrollable sections use the same native virtualization boundary', () => {
  const markup = renderToStaticMarkup(
    <ThemeProvider>
      <List
        initialNumToRender={2}
        keyExtractor={(item) => item.id}
        renderItem={(item) => <ListItem title={item.title} />}
        sections={[
          { key: 'first', title: 'First section', data: items.slice(0, 2) },
          { key: 'second', title: 'Second section', data: items.slice(2) },
        ]}
        testID="virtual-sections"
      />
    </ThemeProvider>,
  );

  expect(markup).toContain('First section');
  expect(markup).toContain('Second');
  expect(markup).not.toContain('Third');
});

test('the leading render slot gets a larger token-based size for a supporting line', () => {
  const markup = renderToStaticMarkup(
    <ThemeProvider>
      <ListItem leading={(size) => <Text>{`single:${size}`}</Text>} title="Single" />
      <ListItem
        description="Description"
        leading={(size) => <Text>{`double:${size}`}</Text>}
        title="Two lines"
      />
      <ListItem description="Icon description" leadingIcon={{ name: 'home' }} title="Icon row" />
    </ThemeProvider>,
  );

  const single = Number(/single:(\d+)/u.exec(markup)?.[1]);
  const double = Number(/double:(\d+)/u.exec(markup)?.[1]);
  expect(single).toBeGreaterThan(0);
  expect(double).toBeGreaterThan(single);
  expect(markup).toContain(`font-size:${double}px`);
});

test('a row with an independent action does not itself become a pressable', () => {
  const markup = renderToStaticMarkup(
    <ThemeProvider>
      <ListItem
        action={
          <Pressable accessibilityLabel="Connect" onPress={() => undefined}>
            <Text>Connect</Text>
          </Pressable>
        }
        testID="account"
        title="Instagram"
      />
      <ListItem selected title="Settings" onPress={() => undefined} />
    </ThemeProvider>,
  );

  expect(markup.match(/role="button"/gu)).toHaveLength(2);
  expect(markup).toContain('data-testid="account"');
  expect(markup).toContain('Connect');
  expect(markup).toContain('Instagram');
});

test('selected rows retain the canonical semantic selection presentation', () => {
  const renderRow = (selected: boolean) =>
    renderToStaticMarkup(
      <ThemeProvider>
        <ListItem selected={selected} title="Settings" onPress={() => undefined} />
      </ThemeProvider>,
    );

  const background = /background-color:[^;"]+/u;
  expect(background.exec(renderRow(true))?.[0]).not.toBe(background.exec(renderRow(false))?.[0]);
});

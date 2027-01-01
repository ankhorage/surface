import { afterAll, beforeAll, expect, test } from 'bun:test';

import { pushEscapeLayer } from './pushEscapeLayer.js';

interface RecordedEvent {
  key: string;
  prevented: boolean;
  repeat: boolean;
  stopped: boolean;
  preventDefault: () => void;
  stopPropagation: () => void;
}

const listeners = new Map<string, (event: RecordedEvent) => void>();
const originalDocument = Reflect.get(globalThis, 'document') as unknown;

beforeAll(() => {
  Reflect.set(globalThis, 'document', {
    addEventListener: (type: string, listener: (event: RecordedEvent) => void) =>
      listeners.set(type, listener),
  });
});

afterAll(() => {
  Reflect.set(globalThis, 'document', originalDocument);
});

/*** Delivers one keyboard event to the registered listener. */
function dispatch(type: 'keydown' | 'keyup', key = 'Escape'): RecordedEvent {
  const event: RecordedEvent = {
    key,
    repeat: false,
    prevented: false,
    stopped: false,
    preventDefault: () => (event.prevented = true),
    stopPropagation: () => (event.stopped = true),
  };
  listeners.get(type)?.(event);
  return event;
}

test('only the topmost layer reacts to Escape and consumes press and release', () => {
  const closed: string[] = [];
  const releaseLower = pushEscapeLayer(() => closed.push('lower'));
  const releaseUpper = pushEscapeLayer(() => closed.push('upper'));

  const press = dispatch('keydown');
  expect([closed, press.prevented, press.stopped]).toEqual([['upper'], true, true]);
  expect(dispatch('keyup').stopped).toBe(true);
  releaseUpper();

  dispatch('keydown');
  expect(closed).toEqual(['upper', 'lower']);
  releaseLower();

  expect(dispatch('keydown').stopped).toBe(false);
  expect(dispatch('keyup').stopped).toBe(false);
});

test('a layer without a handler leaves Escape to its host and shields lower layers', () => {
  const closed: string[] = [];
  const releaseLower = pushEscapeLayer(() => closed.push('lower'));
  const releaseHost = pushEscapeLayer(undefined);

  expect(dispatch('keydown').stopped).toBe(false);
  expect(dispatch('keyup').stopped).toBe(false);
  expect(closed).toEqual([]);

  releaseHost();
  releaseLower();
});

test('other keys pass through', () => {
  const release = pushEscapeLayer(() => {
    throw new Error('Only Escape closes a layer.');
  });

  expect(dispatch('keydown', 'Enter').stopped).toBe(false);
  release();
});

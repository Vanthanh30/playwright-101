import assert from 'node:assert/strict';

export class Assertions {
  static assertEqual<T>(actual: T, expected: T): void {
    assert.deepStrictEqual(actual, expected);
  }

  static assertTrue(value: boolean): void {
    assert.equal(value, true);
  }
}

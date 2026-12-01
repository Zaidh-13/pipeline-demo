const test = require('node:test');
const assert = require('node:assert');
const { nextToken } = require('./token');

test('next patient gets the next token number', () => {
  assert.strictEqual(nextToken(5), 6);
});

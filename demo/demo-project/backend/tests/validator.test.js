const test = require('node:test');
const assert = require('node:assert');

const { validateName } = require('../src/validator');

const validPayload = { firstname: 'Ada', lastname: 'Lovelace' };

test('valid payload passes validation', () => {
  const result = validateName(validPayload);
  assert.strictEqual(result, true);
});

test('missing lastname fails validation', () => {
  const payload = { firstname: 'Alan' };
  const result = validateName(payload);
  assert.strictEqual(result, false);
});

test('extra properties fail validation', () => {
  const payload = { ...validPayload, age: 37 };
  const result = validateName(payload);
  assert.strictEqual(result, false);
});

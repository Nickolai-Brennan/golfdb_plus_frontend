import test from 'node:test';
import assert from 'node:assert/strict';
import { isHealthy } from './health.ts';

test('accepts the verified FastAPI health contract', () => {
  assert.equal(isHealthy({ status: 'ok', service: 'golfdb-developer-api' }), true);
});
test('rejects HTML fallbacks, wrong services and missing values', () => {
  for (const value of [null, '<html/>', {}, {status:'ok'}, {status:'ok',service:'other'}, {status:'down',service:'golfdb-developer-api'}]) {
    assert.equal(isHealthy(value), false);
  }
});

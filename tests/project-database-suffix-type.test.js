import test from 'node:test'
import assert from 'node:assert/strict'
import { getProjectDatabaseName } from '../lib/project-database.js'

test('database suffix must be an eight-character lowercase hex string', () => {
  for (const suffix of [12345678, null, undefined, {}, 'ABCDEFGH', 'abc']) {
    assert.throws(
      () => getProjectDatabaseName('demo', suffix),
      /suffix tidak valid/
    )
  }
})

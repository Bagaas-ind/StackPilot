import test from 'node:test'
import assert from 'node:assert/strict'
import { getProjectDatabaseName } from '../lib/project-database.js'

test('database name generation rejects non-string and blank project names', () => {
  for (const value of [null, undefined, 42, {}, '', '   ']) {
    assert.throws(
      () => getProjectDatabaseName(value, 'a1b2c3d4'),
      /Nama project harus berupa teks/
    )
  }
})

import test from 'node:test'
import assert from 'node:assert/strict'
import { getProjectDatabaseName } from '../lib/project-database.js'

test('database names use a normalized project slug and supplied suffix', () => {
  assert.equal(getProjectDatabaseName('My App.Name', 'a1b2c3d4'), 'stackpilot_my_app_name_a1b2c3d4')
})

test('database name generation rejects empty normalized project names', () => {
  assert.throws(() => getProjectDatabaseName(' !!! ', 'a1b2c3d4'), /tidak dapat dijadikan/)
})

test('database name generation rejects malformed suffixes', () => {
  for (const suffix of ['abc', 'ABCDEFGH', '../12345', '123456789']) {
    assert.throws(() => getProjectDatabaseName('demo', suffix), /suffix tidak valid/)
  }
})

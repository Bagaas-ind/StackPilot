import test from 'node:test'
import assert from 'node:assert/strict'
import { getProjectDatabaseName } from '../lib/project-database.js'

test('database suffix accepts lowercase hexadecimal values only', () => {
  assert.equal(
    getProjectDatabaseName('demo', 'deadbeef'),
    'stackpilot_demo_deadbeef'
  )
  assert.throws(
    () => getProjectDatabaseName('demo', 'DEADBEEF'),
    /suffix tidak valid/
  )
})

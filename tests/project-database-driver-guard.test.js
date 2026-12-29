import test from 'node:test'
import assert from 'node:assert/strict'
import { ensureDatabaseExists } from '../lib/project-database.js'

test('database setup rejects unsupported drivers before reading project files', () => {
  assert.throws(
    () => ensureDatabaseExists('/path/that/does/not/exist', 'mongodb'),
    /Database driver tidak didukung: mongodb/
  )
})

test('sqlite database setup does not require a server environment file', () => {
  assert.doesNotThrow(() => ensureDatabaseExists('/path/that/does/not/exist', 'sqlite'))
})

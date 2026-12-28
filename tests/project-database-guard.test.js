import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { ensureDatabaseExists } from '../lib/project-database.js'

test('mysql database creation rejects a shared or unsafe database name before execution', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'stackpilot-db-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  fs.writeFileSync(path.join(dir, '.env'), 'DB_CONNECTION=mysql\nDB_DATABASE=production\n')
  assert.throws(
    () => ensureDatabaseExists(dir, 'mysql'),
    /tidak valid atau tidak terisolasi/
  )
})

test('postgres database creation rejects an identifier with punctuation', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'stackpilot-db-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  fs.writeFileSync(path.join(dir, '.env'), 'DB_CONNECTION=pgsql\nDB_DATABASE=stackpilot_bad-name_a1b2c3d4\n')
  assert.throws(
    () => ensureDatabaseExists(dir, 'pgsql'),
    /tidak valid atau tidak terisolasi/
  )
})

test('database creation rejects a missing environment file without invoking a driver', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'stackpilot-db-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  assert.throws(() => ensureDatabaseExists(dir, 'mysql'), /ENOENT/)
})

import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { ensureDatabaseExists } from '../lib/project-database.js'

test('rejects a database environment configured for a different driver', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'stackpilot-driver-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  fs.writeFileSync(
    path.join(dir, '.env'),
    'DB_CONNECTION=pgsql\nDB_DATABASE=stackpilot_demo_a1b2c3d4\n'
  )

  assert.throws(
    () => ensureDatabaseExists(dir, 'mysql'),
    /DB_CONNECTION tidak cocok/
  )
})

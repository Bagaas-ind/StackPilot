import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { ensureDatabaseExists } from '../lib/project-database.js'

test('rejects an isolated database name when DB_CONNECTION is missing', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'stackpilot-driver-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  fs.writeFileSync(
    path.join(dir, '.env'),
    'DB_DATABASE=stackpilot_demo_a1b2c3d4\n'
  )

  assert.throws(
    () => ensureDatabaseExists(dir, 'mysql'),
    /DB_CONNECTION tidak cocok/
  )
})

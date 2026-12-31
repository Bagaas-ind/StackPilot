import test from 'node:test'
import assert from 'node:assert/strict'
import { getProjectDatabaseName } from '../lib/project-database.js'

test('database slug generation trims surrounding whitespace through normalization', () => {
  assert.equal(
    getProjectDatabaseName('  Demo App  ', 'a1b2c3d4'),
    'stackpilot_demo_app_a1b2c3d4'
  )
})

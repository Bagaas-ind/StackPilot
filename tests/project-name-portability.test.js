import test from 'node:test'
import assert from 'node:assert/strict'
import { validateProjectName } from '../lib/project-name.js'

test('project names reject whitespace and path separators', () => {
  for (const name of [' app', 'app ', 'app/name', 'app\\name', 'app:name']) {
    assert.equal(validateProjectName(name).ok, false, JSON.stringify(name))
  }
})

test('reserved device names are rejected when followed by multiple extensions', () => {
  for (const name of ['CON.log.txt', 'AUX.backup.zip', 'LPT1.data.csv']) {
    assert.equal(validateProjectName(name).code, 'reserved', name)
  }
})

import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'fs-extra'
import os from 'node:os'
import path from 'node:path'
import { patchUserModel } from '../lib/patch-user-model.js'

function fixture(t, source) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'stackpilot-user-model-'))
  t.after(() => fs.removeSync(root))
  const model = path.join(root, 'app', 'Models', 'User.php')
  fs.ensureDirSync(path.dirname(model))
  fs.writeFileSync(model, source)
  return { root, model }
}

test('adds Sanctum import, trait, and role fillable field', (t) => {
  const { root, model } = fixture(t, `<?php
namespace App\\Models;
use Illuminate\\Foundation\\Auth\\User as Authenticatable;
use Illuminate\\Database\\Eloquent\\Factories\\HasFactory;
use Illuminate\\Notifications\\Notifiable;
class User extends Authenticatable
{
    use HasFactory, Notifiable;
    protected $fillable = ['name', 'email'];
}`)
  const result = patchUserModel(root)
  assert.match(result, /use Laravel\\\\Sanctum\\\\HasApiTokens;/)
  assert.match(result, /use HasApiTokens, HasFactory, Notifiable;/)
  assert.match(result, /'role'/)
  assert.equal(fs.readFileSync(model, 'utf8'), result)
})

test('patching an already patched model is idempotent', (t) => {
  const { root } = fixture(t, `<?php
use Illuminate\\Notifications\\Notifiable;
use Laravel\\Sanctum\\HasApiTokens;
class User
{
    use HasApiTokens, Notifiable;
    protected $fillable = ['name', 'role'];
}`)
  const once = patchUserModel(root)
  const twice = patchUserModel(root)
  assert.equal(twice, once)
})

test('fails clearly when the user model is missing', (t) => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'stackpilot-user-model-'))
  t.after(() => fs.removeSync(root))
  assert.throws(() => patchUserModel(root), /tidak ditemukan/)
})

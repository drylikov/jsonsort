
import test from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const bin = join(dirname(fileURLToPath(import.meta.url)), '..', 'bin', 'index.js')
const run = (args = [], input) =>
  spawnSync(process.execPath, [bin, ...args], { input, encoding: 'utf8' })

const people = [
  { name: 'cara', age: 31 },
  { name: 'alice', age: 27 },
  { name: 'bob', age: 27 }
]

test('sorts an array from stdin by key', () => {
  const res = run(['--criteria', 'name'], JSON.stringify(people))
  assert.equal(res.status, 0)
  assert.deepEqual(JSON.parse(res.stdout).map(p => p.name), ['alice', 'bob', 'cara'])
})

test('stable for equal criteria', () => {
  const res = run(['--criteria', 'age'], JSON.stringify(people))
  assert.deepEqual(JSON.parse(res.stdout).map(p => p.name), ['alice', 'bob', 'cara'])
})

test('arrow function criteria', () => {
  const res = run(['--criteria', 'x => -x.age'], JSON.stringify(people))
  assert.equal(JSON.parse(res.stdout)[0].age, 31)
})

test('object keys sorted recursively', () => {
  const res = run([], JSON.stringify({ b: { z: 1, a: 2 }, a: 3 }))
  const out = JSON.parse(res.stdout)
  assert.deepEqual(Object.keys(out), ['a', 'b'])
  assert.deepEqual(Object.keys(out.b), ['a', 'z'])
})

test('--quiet prints nothing', () => {
  const res = run(['--quiet'], JSON.stringify(people))
  assert.equal(res.status, 0)
  assert.equal(res.stdout.trim(), '')
})

test('--save writes to a given path', () => {
  const dir = mkdtempSync(join(tmpdir(), 'jsonsort-'))
  const src = join(dir, 'in.json')
  const out = join(dir, 'out.json')
  writeFileSync(src, JSON.stringify(people))
  const res = run([src, '--criteria', 'name', '--save', out, '--quiet'])
  assert.equal(res.status, 0)
  assert.deepEqual(JSON.parse(readFileSync(out, 'utf8')).map(p => p.name), ['alice', 'bob', 'cara'])
  rmSync(dir, { recursive: true, force: true })
})

test('--version prints package version', () => {
  const res = run(['--version'])
  assert.equal(res.status, 0)
  assert.match(res.stdout.trim(), /^\d+\.\d+\.\d+/)
})

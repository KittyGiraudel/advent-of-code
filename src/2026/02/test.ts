import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from './'

test('Day 02 — Sample', () => {
  assert.strictEqual(run('obbvb'), 16)
  assert.strictEqual(run('roygbv'), 11)
  assert.strictEqual(run('vbgyor'), 30)
  assert.strictEqual(run('vvvvvv'), 35)
  assert.strictEqual(run('rybryb', true), 32)
  assert.strictEqual(run('vrvbvg', true), 33)
  assert.strictEqual(run('groovyyoyo', true), 55)
  assert.strictEqual(run('roygbvroygbvroygbv', true), 103)
})

test('Day 02 — Solutions', () => {
  const [input] = $.readInput(import.meta)
  assert.strictEqual(run(input), 3769)
  assert.strictEqual(run(input, true), 6175)
})

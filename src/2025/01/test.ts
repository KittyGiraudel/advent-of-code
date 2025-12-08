import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from './'

test('Day 01 — Sample', () => {
  const sample = $.sample(`
  L68
  L30
  R48
  L5
  R60
  L55
  L1
  L99
  R14
  L82
  `)

  assert.strictEqual(run(sample), 3)
  assert.strictEqual(run(sample, true), 6)
})

test('Day 01 — Solutions', () => {
  const input = $.readInput(import.meta)
  assert.strictEqual(run(input, false), 1007)
  assert.strictEqual(run(input, true), 5820)
})

import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from '.'

test('Day 06 — Sample', () => {
  const sample = $.sample(
    `
    7-8
    6-9,8
    1-4,6
    5-7,6,2
    9-2,4
    3-1
    8-3
    `
  )
  assert.strictEqual(run(sample, false, '7'), 6)
  assert.strictEqual(run(sample, true, '7'), '12,22')
})

test('Day 06 — Solutions', () => {
  const input = $.readInput(import.meta)
  assert.strictEqual(run(input, false, '2026'), 1330)
  assert.strictEqual(run(input, true, '2026'), '35,54')
})

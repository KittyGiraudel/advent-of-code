import assert from 'node:assert'
import test from 'node:test'
import { run } from '.'
import $ from '../../helpers'

test('Day 04 — Sample', () => {
  const sample = $.sample(`
    ..@@.@@@@.
    @@@.@.@.@@
    @@@@@.@.@@
    @.@@@@..@.
    @@.@@@@.@@
    .@@@@@@@.@
    .@.@.@.@@@
    @.@@@.@@@@
    .@@@@@@@@.
    @.@.@@@.@.
  `)

  assert.strictEqual(run(sample), 13)
  assert.strictEqual(run(sample, true), 43)
})

test('Day 04 — Solutions', () => {
  const input = $.readInput(import.meta)
  assert.strictEqual(run(input, false), 1393)
  assert.strictEqual(run(input, true), 8643)
})

import assert from 'node:assert'
import test from 'node:test'
import { run } from '.'
import $ from '../../helpers'

test('Day 05 — Sample', () => {
  const sample = $.sample(
    `
    3-5
    10-14
    16-20
    12-18

    1
    5
    8
    11
    17
    32
  `,
    { delimiter: '\n\n' }
  ) as [string, string]

  assert.strictEqual(run(sample), 3)
  assert.strictEqual(run(sample, true), 14)
})

test('Day 05 — Solutions', () => {
  const input = $.readInput(import.meta, { delimiter: '\n\n' }) as [
    string,
    string,
  ]
  assert.strictEqual(run(input, false), 617)
  assert.strictEqual(run(input, true), 338258295736104)
})

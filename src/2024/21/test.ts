import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from './'

test('Day 21 — Sample', () => {
  const sample = $.sample(
    `
    029A
    980A
    179A
    456A
    379A
    `
  )

  assert.strictEqual(run(sample), 126384)
})

test('Day 21 — Solutions', () => {
  const input = $.readInput(import.meta)

  assert.strictEqual(run(input), 137870)
  assert.strictEqual(run(input, true), 170279148659464)
})

import assert from 'node:assert'
import test from 'node:test'
import { run } from '.'
import $ from '../../helpers'

test('Day 06 — Sample', () => {
  const sample = $.sample(
    `
123 328  51 64 
 45 64  387 23 
  6 98  215 314
*   +   *   +  
`,
    { deindent: false }
  )

  assert.strictEqual(run(sample), 4277556)
  assert.strictEqual(run(sample, true), 3263827)
})

test('Day 06 — Solutions', () => {
  const input = $.readInput(import.meta)
  assert.strictEqual(run(input, false), 4805473544166)
  assert.strictEqual(run(input, true), 8907730960817)
})

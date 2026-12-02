import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from '.'

test('Day 09 — Sample', () => {
  const sample = $.sample(`
7,1
11,1
11,7
9,7
9,5
2,5
2,3
7,3
`)

  assert.strictEqual(run(sample), 50)
  assert.strictEqual(run(sample, true), 24)
})

test('Day 09 — Solutions', () => {
  const input = $.readInput(import.meta)
  assert.strictEqual(run(input), 4759930955)
  assert.strictEqual(run(input, true), 1525241870)
})

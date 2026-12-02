import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from '.'

test('Day 03 — Sample', () => {
  const sample = $.sample(`
    987654321111111
    811111111111119
    234234234234278
    818181911112111
  `)

  assert.strictEqual(run(sample), 357)
  assert.strictEqual(run(sample, true), 3121910778619)
})

test('Day 03 — Solutions', () => {
  const input = $.readInput(import.meta)
  assert.strictEqual(run(input, false), 17405)
  assert.strictEqual(run(input, true), 171990312704598)
})

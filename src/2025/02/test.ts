import assert from 'node:assert'
import test from 'node:test'
import { run } from '.'
import $ from '../../helpers'

test('Day 02 — Sample', () => {
  const sample = $.sample(
    '11-22,95-115,998-1012,1188511880-1188511890,222220-222224,1698522-1698528,446443-446449,38593856-38593862,565653-565659,824824821-824824827,2121212118-2121212124',
    { delimiter: ',' }
  )

  assert.strictEqual(run(sample), 1227775554)
  assert.strictEqual(run(sample, true), 4174379265)
})

test('Day 02 — Solutions', () => {
  const input = $.readInput(import.meta, { delimiter: ',' })
  assert.strictEqual(run(input, false), 38310256125)
  assert.strictEqual(run(input, true), 58961152806)
})

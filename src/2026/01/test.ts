import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from './'

test('Day 01 — Sample', () => {
  const sample = $.sample(`
  57
  57
  55
  57
  76
  78
  57
  45
  43
  78
  43
  76
  43
  78
  57
  45
  57
  76
  43
  43
  76
  `)

  assert.strictEqual(run(sample), 186276)
  assert.strictEqual(run(sample, true), 193050)
})

test('Day 01 — Solutions', () => {
  const input = $.readInput(import.meta)
  assert.strictEqual(run(input), 136963232)
  assert.strictEqual(run(input, true), 482478000)
})

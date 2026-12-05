import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from './'

test('Day 05 — Sample', () => {
  assert.strictEqual(run('[9] [*9] [/2] [1->9] [oct] [bksp]'), 4268)
  assert.strictEqual(run('[9] [*9] [/2] [1->9] [oct] [bksp]', true), 35332647)
})

test('Day 05 — Solutions', () => {
  const [input] = $.readInput(import.meta)
  assert.strictEqual(run(input), 17952)
  assert.strictEqual(run(input, true), 41269647)
})

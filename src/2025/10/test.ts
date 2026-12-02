import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from '.'

test('Day 10 — Sample', async () => {
  const sample = $.sample(`
[.##.] (3) (1,3) (2) (2,3) (0,2) (0,1) {3,5,4,7}
[...#.] (0,2,3,4) (2,3) (0,4) (0,1,2) (1,2,3,4) {7,5,12,7,2}
[.###.#] (0,1,2,3,4) (0,3,4) (0,1,2,4,5) (1,2) {10,11,11,5,10,5}
`)
  assert.strictEqual(await run(sample), 7)
  assert.strictEqual(await run(sample, true), 33)
})

test('Day 10 — Solutions', async () => {
  const input = $.readInput(import.meta)
  assert.strictEqual(await run(input), 542)
  assert.strictEqual(await run(input, true), 20871)

  // z3-solver creates worker threads that keep the process alive
  // Explicitly exit after this test completes to allow the test runner to finish
  // Use setImmediate to ensure the test runner has finished processing
  setImmediate(() => process.exit(0))
})

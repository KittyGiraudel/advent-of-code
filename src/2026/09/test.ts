import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from '.'

test('Day 09 — Sample', () => {
  const sample = $.sample(
    `
    ...#..
    ......
    F...F.
    L..7..
    ......
    ...#..
    `
  )
  const sampleB = $.sample(
    `
    ..........
    .|.F..|...
    ..|....-..
    ...L.F-..J
    L...#...-.
    .....-...|
    ..7#L..|..
    |.........
    ..||..-.-.
    ..........
    `
  )
  assert.strictEqual(run(sample, false), 290521)
  assert.strictEqual(run(sample, true), 662985)
  assert.strictEqual(run(sampleB, false), 1853455)
  assert.strictEqual(run(sampleB, true), 2663193)
})

test('Day 09 — Solutions', () => {
  const input = $.readInput(import.meta)
  assert.strictEqual(run(input, false), 7889053572)
  assert.strictEqual(run(input, true), 8669295451)
})

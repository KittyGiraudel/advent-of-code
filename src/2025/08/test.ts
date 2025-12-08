import assert from 'node:assert'
import test from 'node:test'
import { run } from '.'
import $ from '../../helpers'

test('Day 08 — Sample', () => {
  const sample = $.sample(`
162,817,812
57,618,57
906,360,560
592,479,940
352,342,300
466,668,158
542,29,236
431,825,988
739,650,466
52,470,668
216,146,977
819,987,18
117,168,530
805,96,715
346,949,466
970,615,88
941,993,340
862,61,35
984,92,344
425,690,689
`)
 
  assert.strictEqual(run(sample, 10), 40)
  assert.strictEqual(run(sample), 25272)
})

test('Day 08 — Solutions', () => {
  const input = $.readInput(import.meta)
  assert.strictEqual(run(input, 1000), 163548)
  assert.strictEqual(run(input), 772452514)
})

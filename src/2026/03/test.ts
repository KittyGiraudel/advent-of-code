import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from './'

test('Day 03 — Sample', () => {
  const a = $.sample(
    `
    #...#
    .....
    .....
    .....
    #...#
    `
  )
  const b = $.sample(
    `
    .#..#
    .....
    .....
    .#..#
    .....
    `
  )
  const c = $.sample(
    `
    .....
    .....
    .##..
    .##..
    .....
    `
  )
  const d = $.sample(
    `
    #.###
    .##.#
    ##.##
    .#.#.
    .##.#
    `
  )
  const e = $.sample(
    `
    #..#
    .##.
    .##.
    #..#
    `
  )
  const f = $.sample(
    `
    #...#
    .....
    ..#.#
    .....
    #.#.#
    `
  )
  const g = $.sample(
    `
    #...#..
    .......
    ..#...#
    .......
    #...#..
    .......
    ..#...#
    `
  )
  const h = $.sample(
    `
    .##..
    .##.#
    .....
    #.##.
    ..##.
    `
  )
  const i = $.sample(
    `
    #.#.#
    .....
    #.#.#
    .....
    #.#.#
    `
  )
  const j = $.sample(
    `
    #####
    #####
    #####
    #####
    #####
    `
  )

  const k = $.sample(
    `
    #...#
    .....
    .....
    .....
    #...#
    `
  )
  const l = $.sample(
    `
    .#...
    ....#
    .....
    #....
    ...#.
    `
  )
  const m = $.sample(
    `
    ..#..
    .....
    #...#
    .....
    ..#..
    `
  )
  const n = $.sample(
    `
    ....#..
    .......
    #......
    .......
    ......#
    .......
    ..#....
    `
  )
  const o = $.sample(
    `
    #..#..#
    .......
    .......
    #..#..#
    .......
    .......
    #..#..#
    `
  )
  const p = $.sample(
    `
    ..#....
    ....#..
    .#....#
    ...#...
    #....#.
    ..#....
    ....#..
    `
  )
  const q = $.sample(
    `
    #.###
    .##.#
    ##.##
    .#.#.
    .##.#
    `
  )
  const r = $.sample(
    `
    #######
    #######
    #######
    #######
    #######
    #######
    #######
    `
  )

  assert.strictEqual(run(a), 1)
  assert.strictEqual(run(b), 1)
  assert.strictEqual(run(c), 1)
  assert.strictEqual(run(d), 1)
  assert.strictEqual(run(e), 2)
  assert.strictEqual(run(f), 2)
  assert.strictEqual(run(g), 2)
  assert.strictEqual(run(h), 2)
  assert.strictEqual(run(i), 5)
  assert.strictEqual(run(j), 30)
  assert.strictEqual(run(l, true), 1)
  assert.strictEqual(run(k, true), 1)
  assert.strictEqual(run(m, true), 1)
  assert.strictEqual(run(n, true), 1)
  assert.strictEqual(run(o, true), 6)
  assert.strictEqual(run(p, true), 6)
  assert.strictEqual(run(q, true), 5)
  assert.strictEqual(run(r, true), 196)
})

test('Day 03 — Solutions', () => {
  const input = $.readInput(import.meta)
  assert.strictEqual(run(input), 384)
  assert.strictEqual(run(input, true), 1785)
})

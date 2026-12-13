import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from '.'

test('Day 10 — Sample', () => {
  const sample = $.sample(
    `
    ###################
    #@#...#@....#@....#
    #.#.#.#.###.#.#####
    #...#.#.#.#.#.#...#
    #.#####.#.#.#.#.#.#
    #....S#...#S#...#S#
    ###################

    #########################
    #@..#.#@....#@..#.#@....#
    #.###.#.#####.#.#.#####.#
    #.....#.#...#.#.#.#.#...#
    #####.#.#.###.###.#.#.###
    #....S#....S#....S#....S#
    #########################

    #########################
    #@..#...#@....#.#@......#
    #.#.#.#.#.#####.#.#.#####
    #.#...#.#.#.....#.#.....#
    #.#######.#.###.#.#####.#
    #...#...#.#...#.#.#...#.#
    #.#.#.###.###.#.#.###.#.#
    #.#....S#.....#S#...#..S#
    #########################
    `, { delimiter: '\n\n' }
  )
  assert.strictEqual(run(sample, false), 48384)
  assert.strictEqual(run(sample, true), 21 * 16 * 34)
})

test('Day 10 — Solutions', () => {
  const input = $.readInput(import.meta, { delimiter: '\n\n' })
  assert.strictEqual(run(input, false), 31054233600)
  assert.strictEqual(run(input, true), 783045120)
})

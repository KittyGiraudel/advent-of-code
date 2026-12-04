import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from '.'

test('Day 12 — Sample', () => {
  const _sample = $.sample(
    `
    0:
    ###
    ##.
    ##.

    1:
    ###
    ##.
    .##

    2:
    .##
    ###
    ##.

    3:
    ##.
    ###
    ##.

    4:
    ###
    #..
    ###

    5:
    ###
    .#.
    ###

    4x4: 0 0 0 0 2 0
    12x5: 1 0 1 0 2 2
    12x5: 1 0 1 0 3 2
  `,
    { delimiter: '\n\n' }
  )
  // assert.strictEqual(run(sample), 5)
  // assert.strictEqual(run(sample, true), 2)
})

test('Day 12 — Solutions', () => {
  const input = $.readInput(import.meta, { delimiter: '\n\n' })
  assert.strictEqual(run(input), 479)
})

import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from './'

test('Day 04 — Sample', () => {
  assert.strictEqual(run(['rgbrgbrgbr']), 3)
  assert.strictEqual(run(['?rv']), 2)
  assert.strictEqual(run(['o??v???y']), 5)
  assert.strictEqual(run(['??bg?v??']), 4)
  assert.strictEqual(run(['??b?????']), 1)
  assert.strictEqual(run(['???']), 1)
  assert.strictEqual(
    run(
      $.sample(`
        rgbrgbrgbr
        ?rv
        o??v???y
        ??bg?v??
        ??b?????
        ???
      `)
    ),
    16
  )
  assert.strictEqual(
    run(
      $.sample(`
        rro??
        ?g
        ?g???
        ??r?????
        ??g?
        ??
        yy?v?o
        ???v
        b?g??
        ?y??v?or
        ????r?o
        ??
        ?????
        ?r??v?r
      `),
      true
    ),
    16
  )
})

test('Day 04 — Solutions', () => {
  const input = $.readInput(import.meta)
  assert.strictEqual(run(input), 8027)
  assert.strictEqual(run(input, true), 1696)
})

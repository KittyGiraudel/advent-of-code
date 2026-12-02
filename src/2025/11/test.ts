import assert from 'node:assert'
import test from 'node:test'
import $ from '../../helpers'
import { run } from '.'

test('Day 11 — Sample', () => {
  const sample1 = $.sample(`
    aaa: you hhh
    you: bbb ccc
    bbb: ddd eee
    ccc: ddd eee fff
    ddd: ggg
    eee: out
    fff: out
    ggg: out
    hhh: ccc fff iii
    iii: out
  `)
  const sample2 = $.sample(`
    svr: aaa bbb
    aaa: fft
    fft: ccc
    bbb: tty
    tty: ccc
    ccc: ddd eee
    ddd: hub
    hub: fff
    eee: dac
    dac: fff
    fff: ggg hhh
    ggg: out
    hhh: out
  `)
  assert.strictEqual(run(sample1), 5)
  assert.strictEqual(run(sample2, true), 2)
})

test('Day 11 — Solutions', () => {
  const input = $.readInput(import.meta)
  assert.strictEqual(run(input), 603)
  assert.strictEqual(run(input, true), 380961604031372)
})

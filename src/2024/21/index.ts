import $ from '../../helpers'
import type { Coords, Grid } from '../../types'

const NUMERIC_KEYPAD = $.Grid.fromRows(['789', '456', '123', ' 0A'])
const DIRECTION_KEYPAD = $.Grid.fromRows([' ^A', '<v>'])

const costCache = new Map<string, number>()

function cost(fromKey: string, toKey: string, depth: number) {
  const cacheKey = `${fromKey}${toKey}|${depth}`
  if (costCache.has(cacheKey)) return costCache.get(cacheKey) as number

  if (depth === 0) {
    costCache.set(cacheKey, 1)
    return 1
  }

  const seq = moveBetween(DIRECTION_KEYPAD, fromKey, toKey)
  const cost = lengthOnDirPad(seq, depth - 1)

  costCache.set(cacheKey, cost)
  return cost
}

function lengthOnDirPad(sequence: string, depth: number): number {
  let total = 0
  let prev = 'A'

  for (const character of sequence) {
    total += cost(prev, character, depth)
    prev = character
  }

  return total
}

function moveBetween(keypad: Grid<string>, fromKey: string, toKey: string) {
  const fromPos = keypad.findCoords(key => key === fromKey)!
  const toPos = keypad.findCoords(key => key === toKey)!

  const [cRi, cCi] = fromPos
  const [tRi, tCi] = toPos

  const updo = (() => {
    if (tRi > cRi) return 'v'.repeat(tRi - cRi)
    else if (tRi < cRi) return '^'.repeat(cRi - tRi)
    return ''
  })()
  const leri = (() => {
    if (tCi > cCi) return '>'.repeat(tCi - cCi)
    else if (tCi < cCi) return '<'.repeat(cCi - tCi)
    return ''
  })()

  let move = ''

  if (keypad.height === 4) {
    // If you are on the bottom row and going to the left column -> updo + leri
    if (cRi === keypad.height - 1 && tCi === 0) move = updo + leri + 'A'
    // If you are in the far-left column and travelling to the bottom row -> leri + updo
    else if (cCi === 0 && tRi === keypad.height - 1) move = leri + updo + 'A'
  } else {
    // If you are starting on the farthest left column (meaning you are starting on the "<" key) -> leri + updo
    if (cCi === 0) move = leri + updo + 'A'
    // If you are traveling to the farthest left column (meaning you are traveling to the "<" key) -> updo + leri
    else if (tCi === 0) move = updo + leri + 'A'
  }

  if (!move) {
    if (tCi < cCi) move = leri + updo + 'A'
    else move = updo + leri + 'A'
  }

  return move
}

function getSequence(expected: string, start: Coords, keypad: Grid<string>) {
  let path = ''
  let position: Coords = start

  for (const toKey of expected) {
    const fromKey = keypad.get(position)!
    const toPos = keypad.findCoords(key => key === toKey)!

    position = toPos
    path += moveBetween(keypad, fromKey, toKey)
  }

  return path
}

export const run = (codes: string[], part2 = false) => {
  return $.sum(
    codes.map(code => {
      const first = getSequence(code, [3, 2], NUMERIC_KEYPAD)
      const length = lengthOnDirPad(first, part2 ? 25 : 2)
      const [value] = $.numbers(code)

      return length * value
    })
  )
}

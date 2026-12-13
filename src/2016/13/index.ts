import $ from '../../helpers'
import type { Coords } from '../../types'

const isOpenSpace =
  (n: number) =>
  ([y, x]: Coords) => {
    if (x < 0 || y < 0) return false

    const value = x * x + 3 * x + 2 * x * y + y + y * y + n
    const bin = $.toBin(value)
    const ones = $.countInString(bin, '1')

    return ones % 2 === 0
  }

export const run = (end: Coords, n: number, part2 = false) => {
  const start: Coords = [1, 1]
  const { costs, getPath } = $.search.bfs({
    start,
    getNext: curr => $.bordering(curr).filter(isOpenSpace(n)),
    isGoal: ([ri, ci]) => ri === end[0] && ci === end[1],
  })

  // The goal is farther than 50 steps, so stopping there still visits every
  // cell within the limit. `costs` is that distance.
  return part2
    ? Object.values(costs).filter(distance => distance <= 50).length
    : getPath().length
}

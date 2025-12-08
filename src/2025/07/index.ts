import $ from '../../helpers'
import type { Coords } from '../../types'

// Unfortunately, I couldn’t solve part 2… I had to look for some inspiration on Reddit because I
// couldn’t figure out how to solve the performance problem (answer in the trillions).
// See: https://gist.github.com/isaacfink/3eaa27bcc6ea289dca65764649fce517
export const run = (input: string[], part2 = false) => {
  const isSplitter = (value: number) => Number.isNaN(value)

  // The use of `NaN` is a bit peculiar, but it’s just to have a single-typed grid, using only
  // numbers instead of mixing strings and numbers. `NaN` is used where `^` are in the grid.
  const grid = $.Grid.fromRows(input, value =>
    value === 'S' ? 1 : value === '^' ? Number.NaN : 0
  )

  let count = 0

  grid.forEach((curr, [ri, ci]) => {
    const below: Coords = [ri + 1, ci]
    const belowLeft: Coords = [ri + 1, ci - 1]
    const belowRight: Coords = [ri + 1, ci + 1]

    // Ignore splitters and cells where no beam ever went (0) and the last row
    if (isSplitter(curr) || curr === 0 || ri === grid.height - 1) return

    // Look at the cell below the current one: if it is a splitter, increment the count for part 1
    // (to count the amount of splits), and increment the amount of beams that pass through the
    // cells on the side of that beamer
    if (isSplitter(grid.get(below))) {
      count++
      if (ci > 0) grid.set(belowLeft, grid.get(belowLeft) + curr)
      if (ci < grid.width - 1) grid.set(belowRight, grid.get(belowRight) + curr)
    }

    // If the cell below is not a splitter, just increment the amount of beams that pass through it
    else grid.set(below, grid.get(below) + curr)
  })

  return part2
    ? grid.row(-1).reduce((acc, curr) => acc + (isSplitter(curr) ? 0 : curr))
    : count
}

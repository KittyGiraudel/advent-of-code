import $ from '../../helpers'
import type { Coords } from '../../types'

export const run = (input: string[], part2 = false) => {
  const grid = $.Grid.fromRows(input)
  let count = 0

  grid.forEach((value, curr) => {
    if (value === '.') return

    let pos: Coords = [curr[0], curr[1]]

    // To detect “normal” squares, we walk the TL–BR diagonal from our current
    // tree until we find another tree. Then, we check whether we find trees at
    // the other 2 expected corners. If yes, we found a square.
    while (true) {
      pos = $.applyVector(pos, [1, 1])
      const nextOnDiagonal = grid.get(pos)
      if (nextOnDiagonal === '.') continue
      if (!nextOnDiagonal) break
      if (
        grid.get([curr[0], pos[1]]) === '#' &&
        grid.get([pos[0], curr[1]]) === '#'
      )
        count++
    }

    // To detect rotated squares, we iterate towards BR from the current tree
    // to the bottom right edges of the grid. When we find a tree, we now have
    // the TL–BR edge of a potential rotated square. To find out if it is, we
    // consider the vector between these 2 corners, rotate it 90° clock-wise,
    // and apply it to both points: if we found a tree at both positions, this
    // is a rotated square.
    if (part2) {
      for (let ri = curr[0] + 1; ri < grid.height; ri++) {
        for (let ci = curr[1] + 1; ci < grid.width; ci++) {
          const next: Coords = [ri, ci]
          const vector: Coords = [ci - curr[1], -(ri - curr[0])]

          if (grid.get(next) !== '#') continue

          if (
            grid.get($.applyVector(curr, vector)) === '#' &&
            grid.get($.applyVector(next, vector)) === '#'
          )
            count++
        }
      }
    }
  })

  return count
}

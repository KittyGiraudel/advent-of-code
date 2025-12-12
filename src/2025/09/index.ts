import $ from '../../helpers'
import type { Coords, Point } from '../../types'

export const run = (input: string[], part2 = false) => {
  const coords = (input as Point[]).map($.toCoords)
  // The given input forms a closed polygon, which we represent as a series of “edges”, each of
  // which is a segments represented by 2 points (2 coordination pairs)
  const edges = $.edges(coords)
  // We then use a raycasting algorithm to figure out whether a given point is inside our polygon
  const isInside = $.raycast(edges, true)

  let max = 0

  $.pairs(coords).forEach(([a, b]) => {
    const area = getArea(a, b)
    if (area <= max) return

    if (part2) {
      const corners = getCorners(a, b)
      const rEdges = $.edges(corners)
      if (
        // Guarantee there’s no “obviously outside” corner
        corners.some(corner => !isInside(corner)) ||
        // Guarantee the rectangle doesn’t leave the polygon via a proper crossing (handles concave
        // pockets, U-shapes, etc.)
        rEdges.some(rEdge =>
          edges.some(pEdge => $.segmentsIntersect(rEdge, pEdge))
        )
      )
        return
    }

    max = area
  })

  return max
}

function getArea(a: Coords, b: Coords) {
  return (Math.abs(a[0] - b[0]) + 1) * (Math.abs(a[1] - b[1]) + 1)
}

function getCorners(a: Coords, b: Coords) {
  return [
    [a[0], a[1]],
    [a[0], b[1]],
    [b[0], b[1]],
    [b[0], a[1]],
  ] as Coords[]
}

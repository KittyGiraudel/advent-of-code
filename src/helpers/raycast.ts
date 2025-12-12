import type { Coords } from '../types'
import isClamped from './isClamped'
import memo from './memo'
import toPoint from './toPoint'

/**
 * Checks whether the given set of coords is located within the polygon defined by the given edges
 * using the raycasting algorithm. It casts a horizontal ray from the point to the right and counts
 * edge intersections. Odd count = inside; even count = outside.
 * @param edges - Edges forming the considered polygon
 * @param edgeInside - Whether to consider edge points to be *inside*
 */
function raycast(edges: [Coords, Coords][], edgeInside = true) {
  return memo(
    ([px, py]: Coords) => {
      // 1) Boundary check: on any edge? then "inside"
      for (const [a, b] of edges) {
        const [x1, y1] = a
        const [x2, y2] = b

        // Use cross product to check collinearity (point on the line)
        const cross = (x2 - x1) * (py - y1) - (y2 - y1) * (px - x1)
        if (cross !== 0) continue

        // Verify the point is within the bounding box of the segment (inclusive)
        const withinX = isClamped(px, Math.min(x1, x2), Math.max(x1, x2))
        const withinY = isClamped(py, Math.min(y1, y2), Math.max(y1, y2))

        // On the edge → count as inside if `edgeInside`
        if (withinX && withinY) return edgeInside
      }

      // 2) Ray casting for strictly inside/outside
      let intersections = 0

      for (const [a, b] of edges) {
        const [x1, y1] = a
        const [x2, y2] = b

        // Check if the edge crosses the horizontal line through the point
        // (one endpoint above, one below)
        if (y1 > py !== y2 > py) {
          // Computes the x-coordinate where the edge crosses that line using linear interpolation
          const xIntersect = x1 + ((py - y1) * (x2 - x1)) / (y2 - y1)
          // Case 1: xIntersect < Px
          //   |       ← edge crossing
          //   | P──→  ← ray from point P going right
          // Case 2: xIntersect == Px 
          //   |       ← edge crossing
          //   P────→  ← ray from point P going right
          // Case 3: xIntersect > Px
          //   |       ← edge crossing
          // P─┼────→  ← ray from point P going right
          // Only counts if the intersection is to the right of the point (the ray goes right)
          if (xIntersect > px) intersections++
        }
      }

      return intersections % 2 !== 0
    },
    { cacheKey: toPoint }
  )
}

export default raycast

import $ from '../../helpers'
import type { TriCoords, TriPoint } from '../../types'

// Interestingly, the square root is not technically needed since all we want to sort distances
// without caring about the actual value
// See: https://www.reddit.com/r/adventofcode/comments/1phb1ke/comment/nsxbxat
const distance = (a: TriCoords, b: TriCoords) =>
  Math.sqrt((b[0] - a[0]) ** 2 + (b[1] - a[1]) ** 2 + (b[2] - a[2]) ** 2)

export const run = (input: string[], limit?: number) => {
  const boxes = input as TriPoint[]
  const circuits: Set<Set<TriPoint>> = new Set(boxes.map(box => new Set([box])))
  const distances = $.pairs(boxes)
    .map(([a, b]) => ({
      a,
      b,
      distance: distance($.toCoords(a), $.toCoords(b)),
    }))
    .sort((a, b) => a.distance - b.distance)

  for (let i = 0; i < (limit ?? distances.length); i++) {
    const { a, b } = distances[i]

    // Find the two circuits
    const cA = Array.from(circuits).find(circuit => circuit.has(a))!
    const cB = Array.from(circuits).find(circuit => circuit.has(b))!

    // If they are disjoint, remove both and add their union
    if (cA.isDisjointFrom(cB))
      circuits.add(cA.union(cB)), circuits.delete(cA), circuits.delete(cB)

    if (circuits.size === 1)
      return $.toCoords(a)[0] * $.toCoords(b)[0]
  }

  return $.product(
    Array.from(circuits)
      .map(circuit => circuit.size)
      .sort((a, b) => b - a)
      .slice(0, 3)
  )
}

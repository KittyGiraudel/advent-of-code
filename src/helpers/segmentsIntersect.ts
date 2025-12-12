import type { Coords } from '../types'

// See: https://medium.com/@python-javascript-php-html-css/optimizing-line-segment-intersection-detection-in-javascript-7d9ead12bdb5
function segmentsIntersect(ab: [Coords, Coords], cd: [Coords, Coords]) {
  const [a1, a2] = ab
  const [b1, b2] = cd
  const dxA = a2[0] - a1[0]
  const dyA = a2[1] - a1[1]
  const dxB = b2[0] - b1[0]
  const dyB = b2[1] - b1[1]
  const p0 = dyB * (b2[0] - a1[0]) - dxB * (b2[1] - a1[1])
  const p1 = dyB * (b2[0] - a2[0]) - dxB * (b2[1] - a2[1])
  const p2 = dyA * (a2[0] - b1[0]) - dxA * (a2[1] - b1[1])
  const p3 = dyA * (a2[0] - b2[0]) - dxA * (a2[1] - b2[1])
  return p0 * p1 < 0 && p2 * p3 < 0
}

export default segmentsIntersect

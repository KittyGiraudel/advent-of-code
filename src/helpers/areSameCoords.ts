import type { Coords } from '../types'

/**
 * Return whether both given sets of coordinates are the same.
 * @param a - First set of coords
 * @param b - Second set of coords
 * @returns {boolean}
 */
const areSameCoords = (a: Coords, b: Coords | null) =>
  a[0] === b?.[0] && a[1] === b?.[1]

export default areSameCoords

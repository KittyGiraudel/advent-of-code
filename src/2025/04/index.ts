import $ from '../../helpers'

export const run = (input: string[], part2 = false) => {
  const grid = $.Grid.fromRows(input)
  let count = 0

  while (true) {
    // Find candidates matching the predicate
    const candidates = grid.filterCoords(
      (item, coords) =>
        item === '@' &&
        $.surrounding(coords).filter(coords => grid.get(coords) === '@')
          .length < 4
    )
    count += candidates.length

    // If we ran out of candidates (or do a single pass for part 1), return
    if (candidates.length === 0 || !part2) return count

    // Remove candidates and loop again
    candidates.forEach(coords => grid.set(coords, '.'))
  }
}

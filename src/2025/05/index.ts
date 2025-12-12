import $ from '../../helpers'
import type { Range } from '../../types'

function mergeRanges(ranges: Range[]) {
  const nextRanges: Range[] = []

  for (const range of ranges) {
    let isOverlapping = false

    for (const nextRange of nextRanges) {
      // It is possible for `overlap` to be truthy *and* none of the next range boundarie to be
      // within the current range if the current range is *fully included* in the next reange — in
      // such a case, which should do nothing
      if (range.overlaps(nextRange)) isOverlapping = true
      if (range.includes(nextRange.start)) nextRange.start = range.start
      if (range.includes(nextRange.end)) nextRange.end = range.end
    }

    if (!isOverlapping) nextRanges.push(range)
  }

  return nextRanges
}

export const run = (
  [rawRanges, rawIngredients]: [string, string],
  part2 = false
) => {
  const ingredients = $.numbers(rawIngredients)
  const ranges = rawRanges
    .split('\n')
    .map(
      value =>
        new $.Range(...(value.split('-').map(Number) as [number, number]))
    )

  if (!part2) {
    return ingredients.filter(i => ranges.some(r => r.includes(i))).length
  }

  let curr = ranges
  let next = ranges

  do {
    const save = next
    next = mergeRanges(curr)
    curr = save
  } while (curr.length !== next.length)

  return curr.reduce((total, range) => total + range.size + 1, 0)
}

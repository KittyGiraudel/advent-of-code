import $ from '../../helpers'
import type { Range, TriCoords } from '../../types'

const createRanges = (group: string) =>
  group
    .split('\n')
    .slice(1)
    .map(line => $.numbers(line) as TriCoords)

const convert = (value: number, ranges: TriCoords[]) => {
  const range = ranges
    .sort((a, b) => a[0] - b[0])
    .find(([_, source, length]) => value >= source && value <= source + length)

  return range ? value + range[0] - range[1] : value
}

class TRange extends $.Range {
  transformed?: boolean

  constructor(start: number, end: number, transformed?: boolean) {
    super(start, end)
    this.transformed = transformed ?? false
  }

  public subtractIntersection(intersection: Range): TRange[] {
    const result: TRange[] = []

    if (this.start < intersection.start)
      result.push(new TRange(this.start, intersection.start))

    if (this.end > intersection.end)
      result.push(new TRange(intersection.end, this.end))

    return result
  }
}

class GardenMap {
  public destination: TRange
  public source: TRange

  constructor(destination: number, source: number, length: number) {
    this.destination = new TRange(destination, destination + length)
    this.source = new TRange(source, source + length)
  }

  get offset() {
    return this.destination.start - this.source.start
  }

  public transformRange(input: TRange): TRange[] {
    if (input.transformed) return [input]

    const intersection = this.source.intersection(input)

    if (!intersection) return [input]

    const transformed = new TRange(
      intersection.start + this.offset,
      intersection.end + this.offset,
      true
    )

    return [transformed, ...input.subtractIntersection(intersection)]
  }
}

export const run = ([seedGroup, ...rawGroups]: string[], part2 = false) => {
  const seeds = $.numbers(seedGroup)
  const rangeGroups = rawGroups.map(createRanges)

  if (!part2) {
    return Math.min(...seeds.map(seed => rangeGroups.reduce(convert, seed)))
  }

  // I’m not smart enough to solve part 2. I went pretty far with a binary
  // search solution but couldn’t make it work (not even sure if possible). I
  // eventually understood it was about manipulating ranges, finding out their
  // intersection and whatnot, but it’s not something I’m too comfortable with
  // so I followed a TypeScript solution found on Reddit.
  // See: https://github.com/burkayanduv/advent-of-code-2023/blob/main/src/d5/p2.ts
  const pairs = $.chunk(seeds, 2)
  const seedRanges = pairs.map(pair => new TRange(pair[0], pair[0] + pair[1]))
  const groups = rangeGroups.map(triplets =>
    triplets.map(triplet => new GardenMap(...triplet))
  )

  const resetTransformed = (ranges: TRange[]) => {
    for (const range of ranges) range.transformed = false
    return ranges
  }

  const getGroupTransform = (ranges: TRange[], group: GardenMap[]) =>
    group.reduce(
      (acc, map) => acc.flatMap(range => map.transformRange(range)),
      resetTransformed(ranges)
    )

  const getSeedLocation = (ranges: TRange[], groups: GardenMap[][]) =>
    groups.reduce(getGroupTransform, ranges)

  return Math.min(
    ...getSeedLocation(seedRanges, groups).map(range => range.start)
  )
}

import $ from '../../helpers'

const parseLine = (line: string) =>
  line.split(',').map(value => $.Range.from(value as `${number}-${number}`))

export const getInclusions = (lines: string[]) =>
  lines.map(parseLine).filter(([a, b]) => a.within(b) || b.within(a)).length

export const getOverlaps = (lines: string[]) =>
  lines.map(parseLine).filter(([a, b]) => a.overlaps(b)).length

import isClamped from './isClamped'

class Range {
  start: number
  end: number

  constructor(start: number, end: number) {
    this.start = start
    this.end = end
  }

  get size() {
    return this.end - this.start
  }

  static from(value: `${number}-${number}`) {
    const [start, end] = value.split('-').map(Number)
    return new Range(start, end)
  }

  includes(value: number) {
    return isClamped(value, this.start, this.end)
  }

  overlaps(range: Range) {
    return this.includes(range.start) || range.includes(this.start)
  }

  contains(range: Range) {
    return this.includes(range.start) && this.includes(range.end)
  }

  within(range: Range) {
    return range.contains(this)
  }

  intersection(range: Range) {
    if (!this.overlaps(range)) return null

    return new Range(
      Math.max(this.start, range.start),
      Math.min(this.end, range.end)
    )
  }

  union(range: Range) {
    if (!this.overlaps(range)) return null

    return new Range(
      Math.min(this.start, range.start),
      Math.max(this.end, range.end)
    )
  }
}

export default Range

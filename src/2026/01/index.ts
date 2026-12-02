import $ from '../../helpers'

export const run = (input: string[], part2 = false) => {
  const keys = Object.entries($.frequency(input))
    .sort((a, b) => b[1] - a[1])
    .map(([key]) => +key)
  return $.product(part2 ? keys.slice(-3) : keys.slice(0, 3))
}

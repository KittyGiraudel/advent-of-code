type Path = string[]

export const run = (input: string[], part2 = false) => {
  const start = part2 ? 'svr' : 'you'
  const end = 'out'
  const cache = new Map<string, number>()
  const map = input.reduce<Record<string, string[]>>((acc, line) => {
    const [key, value] = line.split(': ')
    acc[key] = value.split(' ')
    return acc
  }, {})

  const countPaths = (
    current: string,
    hasDac: boolean,
    hasFft: boolean
  ): number => {
    const nextHasDac = hasDac || current === 'dac'
    const nextHasFft = hasFft || current === 'fft'

    const key = [current, +nextHasDac, +nextHasFft].join(',')
    if (cache.has(key)) return cache.get(key)!

    if (current === end) {
      cache.set(key, +(nextHasDac && nextHasFft))
      return +(nextHasDac && nextHasFft)
    }

    const count = map[current].reduce(
      (acc, next) => acc + countPaths(next, nextHasDac, nextHasFft),
      0
    )
    cache.set(key, count)

    return count
  }

  return countPaths(start, !part2, !part2)
}

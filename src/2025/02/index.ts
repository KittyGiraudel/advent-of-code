export const run = (input: string[], part2 = false) => {
  const re = part2 ? /^(\d+)\1+$/ : /^(\d+)\1$/

  return input
    .map(string => string.split('-').map(Number))
    .reduce((total, [a, b]) => {
      for (let x = a; x <= b; x++) if (re.test(String(x))) total += x
      return total
    }, 0)
}

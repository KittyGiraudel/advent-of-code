export const run = (input: string, part2: boolean = false) => {
  const order = Array.from('roygbv')
  const letters = Array.from(input)

  let position = 0
  let distance = 0

  while (letters.length > 0) {
    if (part2) {
      letters.sort((a, b) => {
        let A = (order.indexOf(a) === position) ? Infinity : order.indexOf(a) - position
        let B = (order.indexOf(b) === position) ? Infinity : order.indexOf(b) - position
        return B - A
      })
    }

    const next = order.indexOf(letters.shift()!)

    distance += next <= position ? (order.length - position) + next : next - position
    position = next
  }

  return distance
}

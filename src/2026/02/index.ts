export const run = (input: string, part2: boolean = false) => {
  const order = Array.from('roygbv')
  const length = order.length
  const instructions = Array.from(input).map(letter => order.indexOf(letter))

  let position = 0

  while (instructions.length > 0) {
    const relPos = position % length
    if (part2)
      instructions.sort(
        (a, b) => (b - relPos || length) - (a - relPos || length)
      )
    const distance = instructions.shift()! - relPos
    position += distance <= 0 ? distance + length : distance
  }

  return position
}

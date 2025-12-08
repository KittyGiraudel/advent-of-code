export const run = (input: string[], part2 = false) => {
  const size = part2 ? 12 : 2

  return input.reduce((total, bank) => {
    const numbers = Array.from(bank, Number)
    let joltage = ''
    let leftmost = 0

    // Iterate until we have a joltage of the expected size. At each iteration, find the highest 
    // number between the leftmost index we have used, and the rightmost index that still allows for
    // a joltage of the expected size. Shift the leftmost and rightmost index with each iteration.
    while (joltage.length < size) {
      // Get the valid bank slice in which we can find a candidate
      const remaining = size - joltage.length
      const rightmost = bank.length - remaining + 1
      const slice = numbers.slice(leftmost, rightmost)

      // Find the highest battery and its position in the whole bank (not just the slice)
      const battery = Math.max(...slice)
      const index = numbers.indexOf(battery, leftmost)

      // Update our current state
      joltage = String(battery)
      leftmost = index + 1
    }

    return total + Number(joltage)
  }, 0)
}

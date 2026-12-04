import $ from '../../helpers'

const letters = Array.from('roygbv')

const regexify = (barcode: string) =>
  new RegExp('^' + barcode.replace(/\?/g, '[roygbv]') + '$', 'y')

function getCount(barcode: string) {
  const start = ''
  const frontier = [start]
  const re = regexify(barcode)

  while (frontier.length) {
    const curr = frontier.shift()!
    const repeat = Math.ceil(barcode.length / (curr.length || 1))
    const repeated = curr.repeat(repeat).slice(0, barcode.length)

    if (re.test(repeated)) {
      return curr.length
    }

    for (const letter of letters) {
      const next = curr + letter
      if (next.length > barcode.length) continue

      const at = barcode[next.length - 1]
      if (at !== letter && at !== '?') continue

      frontier.push(next)
    }
  }

  return 0
}

export const run = (input: string[], part2 = false) => {
  if (!part2) return $.sum(input.map(barcode => getCount(barcode)))

  const barcode = input.join('')
  const maximum = barcode.length

  // I needed some guidance from AI to find a workable solution for part 2, but
  // I managed to write it myself, so I take that as a win.
  //
  // The idea is to stop caring about *what* sequence matches, and just focus on
  // its length (which is what is requested). To do that, we basically check
  // every length one by one starting from 1, until we find one that matches —
  // that’s how we find the shortest sequence length.
  //
  // Within a given length, we check whether all characters in the string at the
  // given interval actually match (same or `?`). For instance, if the answer is
  // 4, then all chars at indices 0, 4, 8, 12, 16… must match; and all chars at
  // indices 1, 5, 9, 13, 17… must match; as well as all chars at indices 2, 6,
  // 10, 14, 18… and so on. If any sequence fails, then this length is ruled out
  // and we move on to the next.
  a: for (let candidate = 1; candidate <= maximum; candidate++) {
    for (let startIndex = 0; startIndex < candidate; startIndex++) {
      if (!allEqualAtInterval(startIndex, candidate)) continue a
    }

    return candidate
  }

  function allEqualAtInterval(startIndex: number, interval: number) {
    let letter: string | null = null

    for (let index = startIndex; index < maximum; index += interval) {
      const actual = barcode[index]
      if (actual === '?') continue
      if (!letter) letter = actual
      else if (actual !== letter) return false
    }

    return true
  }
}

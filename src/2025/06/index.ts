import $ from '../../helpers'

// Consider the example:
// 123 328  51 64
//  45 64  387 23
//   6 98  215 314
// *   +   *   +
export const run = (lines: string[], part2 = false) => {
  // We first retrieve the indexes at which there are only spaces:
  // -> [ 3, 7, 11 ]
  const gutters = findGutterIndexes(lines)
  // We set aside the row of symbols, ignoring all spaces
  // -> [ '*', '+', '*', '+' ]
  const symbols = lines[lines.length - 1].split(/\s+/)
  // We parse each line into a row of *strings* preserving relevant spaces
  // [
  //   [ '123', '328', ' 51', '64 ' ],
  //   [ ' 45', '64 ', '387', '23 ' ],
  //   [ '  6', '98 ', '215', '314' ]
  // ]
  const rows = lines.slice(0, -1).map(line => splitAtIndex(line, gutters))
  // We rotate the rows into columns (basically like a matrix rotation)
  // [
  //   [ '123', ' 45', '  6' ],
  //   [ '328', '64 ', '98 ' ],
  //   [ ' 51', '387', '215' ],
  //   [ '64 ', '23 ', '314' ]
  // ]
  const columns = getColumns(rows)

  return columns.reduce((total, column, index) => {
    // For part 1, the problem values are just the numbers as given
    // [ 123, 45, 6 ]
    // For part 2, the problem values need to be read character by character
    // [ 1, 24, 356 ]
    const values = part2
      ? Array.from(
          { length: Math.max(...column.map(value => value.length)) },
          (_, i) => +column.map(value => value[i]).join('')
        )
      : column.map(Number)
    if (symbols[index] === '+') return total + $.sum(values)
    if (symbols[index] === '*') return total + $.product(values)
    throw new Error('Invalid operator.')
  }, 0)
}

function splitAtIndex(input: string, indexes: number[]) {
  const parts: string[] = []
  let string = input

  indexes
    .slice(0)
    .reverse()
    .forEach(index => {
      parts.unshift(string.slice(index + 1))
      string = string.slice(0, index)
    })

  parts.unshift(string)
  return parts
}

function findGutterIndexes(lines: string[]) {
  const gutters: number[] = []
  const width = Math.max(...lines.map(line => line.length))

  for (let ci = 0; ci < width; ci++) {
    let isGutter = true
    for (let ri = 0; ri < lines.length; ri++) {
      if (lines[ri][ci] !== ' ') {
        isGutter = false
        break
      }
    }
    if (isGutter) gutters.push(ci)
  }

  return gutters
}

function getColumns(rows: string[][]) {
  const columns: typeof rows = []
  for (let i = 0; i < rows[0].length; i++) columns.push($.column(rows, i))
  return columns
}

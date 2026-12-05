import $ from '../../helpers'

function pressButton(score: number, button: string, withCap = false) {
  let next = score

  if (/^\d$/.test(button)) next = score * 10 + Number.parseInt(button, 10)
  if (button.startsWith('*')) next = score * +button.slice(1)
  if (button.startsWith('/')) next = Math.floor(score / +button.slice(1))
  if (button === 'oct') next = +score.toString(8)
  if (button === 'bksp') next = Math.floor(score / 10)
  if (button.includes('->')) {
    const [from, to] = button.split('->')
    next = +String(score).replace(new RegExp(from, 'g'), to)
  }

  return !withCap || next <= 9_999 ? next : score
}

export const run = (input: string, part2 = false) => {
  const buttons = input.split(' ').map(a => a.slice(1, -1))

  const { graph } = $.search.bfs({
    start: { depth: 0, score: 0 },
    toKey: ({ score }) => String(score),
    getNext: curr => {
      if (!part2 && curr.depth === 3) return []
      return buttons.map(button => ({
        score: pressButton(curr.score, button, part2),
        depth: curr.depth + 1,
      }))
    },
  })

  return $.sum(Object.keys(graph).map(Number))
}

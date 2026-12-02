import $ from '../../helpers'
import type { Arith, Z3Context } from '../../helpers/z3'

type Machine = {
  lights: number[] // # = 1, . = 0
  buttons: Array<number[]>
  joltage: number[]
}

const parseMachine = (line: string): Machine => {
  const [first, ...rest] = line.split(' ')
  const last = rest.pop()!
  const lights = Array.from(first)
    .slice(1, -1)
    .map(value => (value === '#' ? 1 : 0))
  const joltage = JSON.parse(last.replace('{', '[').replace('}', ']'))
  const buttons = rest.map(button =>
    JSON.parse(button.replace('(', '[').replace(')', ']'))
  )
  return { lights, buttons, joltage }
}

export const run = async (input: string[], part2 = false) => {
  const machines = input.map(parseMachine)

  if (part2) {
    const Z3 = await $.z3('2025/10')
    let total = 0
    for (const machine of machines)
      total += await solveLinearEquation(Z3, machine)
    return total
  }

  const calibrations = machines.map(({ lights, buttons }) => {
    const expected = lights.join(',')
    const result = $.search.bfs<{ lights: number[]; presses: number }>({
      start: { lights: lights.map(() => 0), presses: 0 },
      toKey: curr => curr.lights.join(',') + ' ' + curr.presses,
      isGoal: curr => curr.lights.join(',') === expected,
      getNext: curr =>
        buttons.map(b => ({
          lights: curr.lights.map((l, li) => (b.includes(li) ? +!l : l)),
          presses: curr.presses + 1,
        })),
    })

    return result.end?.presses ?? 0
  })

  return $.sum(calibrations)
}

async function solveLinearEquation(
  { Int, Optimize }: Z3Context<'2025/10'>,
  { buttons, joltage }: Machine
) {
  const solver = new Optimize()

  // Define the variables: one per button
  const xs = buttons.map((_, i) => Int.const(`x${i}`))

  // Enforce positive integers
  solver.add(...xs.map(x => x.ge(Int.val(0))))

  // For each light, compose a sum expression based on the buttons that touch it
  joltage.forEach((expected, ji) => {
    // expr = Σ_{b includes ji} xs[bi]
    const expr = buttons.reduce<Arith<'2025/10'>>(
      // If this button impacts that light, add the button variable to the expression
      (expr, button, bi) => (button.includes(ji) ? expr.add(xs[bi]) : expr),
      Int.val(0)
    )
    solver.add(expr.eq(Int.val(expected)))
  })

  // Expect the lowest amount of presses possible
  const total = xs.reduce((acc, x) => acc.add(x), Int.val(0))
  solver.minimize(total)

  // Solve the linear equation
  const result = await solver.check()
  if (result !== 'sat') return 0

  // Retrieve the amount of presses
  return xs.reduce((acc, x) => acc + +solver.model().get(x), 0)
}

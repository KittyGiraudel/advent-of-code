import $ from '../../helpers'
import type Grid from '../../helpers/Grid'
import type { Coords, Point } from '../../types'

// I’ve decided to remap the default characters to unicode box drawing characters to make it easier
// on the eyes in the terminal.
const SYMBOLS = ['│', '─', '┌', '┐', '└', '┘'] as const
const WALL = '#'
const UNKNOWN = '.'
const FULL_SYMBOLS = [...SYMBOLS, UNKNOWN, WALL] as const

type Symbol = (typeof SYMBOLS)[number]
type Unknown = typeof UNKNOWN
type Anything = (typeof FULL_SYMBOLS)[number]

const SYMBOL_REMAPPING: Record<string, Anything> = {
  '|': '│',
  '-': '─',
  F: '┌',
  '7': '┐',
  L: '└',
  J: '┘',
  '.': '.',
  '#': '#',
}

const SYMBOL_SCORES: Record<Anything, number> = {
  '│': 2,
  '─': 3,
  '┌': 5,
  '┐': 7,
  '└': 11,
  '┘': 13,
  '#': 0,
  '.': 0,
}

// This map is used to determine whether the neighbor on a given side is connected to the current
// cell. For instance, the northern neighbor (N) is connected if it is │, ┌, or ┐.
const CONNECTORS: Record<'N' | 'E' | 'S' | 'W', Set<Anything>> = {
  N: new Set<Anything>(['│', '┌', '┐']),
  E: new Set<Anything>(['─', '┐', '┘']),
  S: new Set<Anything>(['│', '└', '┘']),
  W: new Set<Anything>(['─', '┌', '└']),
}

// This map is somewhat the opposite to the previous one: it’s used to determine which symbols can
// no longer be possible *if* the neighbor on a given side is connected. For instance, if the
// northern neighbor (N) is connected, then the current cell can no longer be ─, ┌ or ┐.
const DISCONNECTORS: Record<'N' | 'E' | 'S' | 'W', Set<Anything>> = {
  N: new Set<Anything>(['─', '┌', '┐']),
  E: new Set<Anything>(['│', '┐', '┘']),
  S: new Set<Anything>(['─', '└', '┘']),
  W: new Set<Anything>(['│', '┌', '└']),
}

// This function returns what are the available symbols for the current cell (provided it contains
// an unknown `.`). For instance, if the western neighbor (W) is └ and the easter neighbor (E) is ─,
// then this cell must be ─ as well. It doesn’t necessarily return a single symbol though, it
// returns as many as possible options.
function getOptionsForUnknown(grid: Grid<Anything>, coords: Coords) {
  const value = grid.get(coords)
  if (value !== UNKNOWN) return []

  let options = new Set<Symbol>(SYMBOLS)
  const [N, E, S, W] = $.bordering(coords).map(c => grid.get(c))

  const connectsN = CONNECTORS.N.has(N)
  const connectsS = CONNECTORS.S.has(S)
  const connectsE = CONNECTORS.E.has(E)
  const connectsW = CONNECTORS.W.has(W)

  if (N !== UNKNOWN)
    options = options.difference(connectsN ? DISCONNECTORS.N : CONNECTORS.S)
  if (S !== UNKNOWN)
    options = options.difference(connectsS ? DISCONNECTORS.S : CONNECTORS.N)
  if (W !== UNKNOWN)
    options = options.difference(connectsW ? DISCONNECTORS.W : CONNECTORS.E)
  if (E !== UNKNOWN)
    options = options.difference(connectsE ? DISCONNECTORS.E : CONNECTORS.W)

  if (connectsE && connectsW) options = options.intersection(new Set('─'))
  if (connectsN && connectsS) options = options.intersection(new Set('│'))
  if (connectsN && connectsE) options = options.intersection(new Set('└'))
  if (connectsN && connectsW) options = options.intersection(new Set('┘'))
  if (connectsS && connectsW) options = options.intersection(new Set('┐'))
  if (connectsS && connectsE) options = options.intersection(new Set('┌'))

  return Array.from(options)
}

function resolveGrid(grid: Grid<Anything>, expectedLength: number) {
  // As long as there remains unknown cells (`.`), we keep iteratively resolving the grid
  while (grid.some(isUnknown)) {
    // We find all unknown cells (`.`). If it has:
    // - A single option, we can just set it
    // - Multiple options, which we try independently — if they all cause the grid to become
    //   invalid *but one*, we know that one is correct
    grid.filterCoords(isUnknown).forEach(coords => {
      if (setIfGuaranteed(grid, coords)) return

      const options = getOptionsForUnknown(grid, coords)
      const checks = options.map(option =>
        isOptionInvalid(grid, coords, option, expectedLength)
      )
      const invalids = checks.filter(isInvalid => isInvalid)

      if (invalids.length === checks.length - 1)
        grid.set(coords, options[checks.indexOf(false)])
    })
  }
}

function isUnknown(value: Anything): value is Unknown {
  return value === UNKNOWN
}

function getEdges(value: Anything, position: Coords) {
  const [N, E, S, W] = $.bordering(position)
  if (value === '│') return [N, S]
  if (value === '─') return [E, W]
  if (value === '┌') return [S, E]
  if (value === '┐') return [S, W]
  if (value === '└') return [E, N]
  if (value === '┘') return [W, N]
  return []
}

// This function walks a given pipe sequentially and returns both a set of visited points, and
// whether or not the pipe formed a complete loop.
function walkPipe(grid: Grid<Anything>, start: Coords) {
  let curr = start
  let prev: Coords | null = null
  const visited = new Set<Point>([$.toPoint(start)])
  let hasLooped = false

  while (true) {
    const edges = getEdges(grid.get(curr), curr)
    if (!edges) break

    const [next] = edges.filter(edge => !$.areSameCoords(edge, prev))
    if (!next) break

    prev = curr
    curr = next
    visited.add($.toPoint(next))

    if ($.areSameCoords(next, start)) {
      hasLooped = true
      break
    }
  }

  return { hasLooped, visited }
}

// This is essentially semantically equivalent to the `resolveGuaranteed` function but in a more
// performant way: it only follows a propagation until it stops impacting the rest of the grid
// instead of processing the whole grid every time.
function propagate(grid: Grid<Anything>, written: Coords) {
  const chain = [written]
  const queue = $.bordering(written).filter(coords =>
    isUnknown(grid.get(coords))
  )

  while (queue.length) {
    const cell = queue.pop()
    if (!cell || !isUnknown(grid.get(cell)) || !setIfGuaranteed(grid, cell))
      continue

    chain.push(cell)
    queue.push(
      ...$.bordering(cell).filter(coords => isUnknown(grid.get(coords)))
    )
  }

  return chain
}

function undo(grid: Grid<Anything>, cells: Coords[]) {
  cells.forEach(cell => grid.set(cell, UNKNOWN))
}

function setIfGuaranteed(grid: Grid<Anything>, cell: Coords) {
  const options = getOptionsForUnknown(grid, cell)
  return options.length === 1 ? (grid.set(cell, options[0]), true) : false
}

// This function determines whether applying the given option at the position of the given
// unknown would return an invalid grid (a grid that would never be able to fully resolved as a
// single looping pipe).
//
// To do so, it starts by setting the symbol at the position. Then, it propagates the change until
// nothing else moves. It the walks the pipe to see if it’s valid. If the pipe has formed a looped
// but its length doesn’t cover the expected length, it’s invalid. It resets the grid to what it
// was before returning — this is to avoid expensive `grid.clone()` (250ms vs. 5s).
function isOptionInvalid(
  grid: Grid<Anything>,
  coords: Coords,
  option: Symbol,
  expectedLength: number
) {
  grid.set(coords, option)

  const chain = propagate(grid, coords)
  const { hasLooped, visited } = walkPipe(grid, coords)

  undo(grid, chain)

  return hasLooped && visited.size !== expectedLength
}

function resolveGuaranteed(grid: Grid<Anything>) {
  let settled = false

  while ((settled = !settled)) {
    grid.filterCoords(isUnknown).forEach(coords => {
      if (setIfGuaranteed(grid, coords)) settled = false
    })
  }
}

function scoreCell(cell: Anything, [ri, ci]: Coords) {
  if (cell === WALL || cell === UNKNOWN) return 0
  return SYMBOL_SCORES[cell] * (1 + ri + ci * 1000)
}

function scoreGrid(grid: Grid<Anything>) {
  return grid.reduce((acc, cell, coords) => acc + scoreCell(cell, coords), 0)
}

export const run = (input: string[], part2 = false) => {
  const grid = $.Grid.fromRows<Anything>(
    input,
    value => SYMBOL_REMAPPING[value as Anything]
  )
  const expectedLength =
    grid.width * grid.height - grid.count(item => item === WALL)

  // We start by resolving unknowns (`.`) that have a single possible option. This is all that’s
  // required for part 1.
  resolveGuaranteed(grid)

  // For part 2, we resove the entire grid by finding unknowns (`.`) that have multiple possible
  // options. If all of them ends up causing the grid to be unsolvable *but one*, that means that
  // one is the correct one, so we can set it. This is repeated until the grid is fully resolved.
  if (part2) resolveGrid(grid, expectedLength)

  return scoreGrid(grid)
}

import $ from '../../helpers'
import type { Coords, Grid, Point, SearchGraph } from '../../types'
import { Intcode } from '../05'

const DIRECTIONS = [1, 4, 2, 3]

type Node = {
  position: Coords
  program: Intcode
}

const addProgramCopy = (curr: Node) => (next: Node, index: number) =>
  ({
    ...next,
    program: curr.program.snapshot().setInput(DIRECTIONS[index]).run(),
  }) as Node

const discover = (input: string) =>
  $.search.bfs<Node>({
    start: { position: [0, 0], program: new Intcode(input) },
    emptyAfterGoal: true,
    toKey: curr => $.toPoint(curr.position),
    isGoal: curr => curr.program.getOutput<number>() === 2,
    getNext: (curr: Node) =>
      $.bordering(curr.position)
        .map(coords => ({ position: coords, program: new Intcode('') }))
        .map(addProgramCopy(curr))
        .filter((next: Node) => next.program.outputs[0]),
  })

export const getDistanceToOxygen = (input: string) =>
  discover(input).getPath().length

const padGrid = (grid: Grid<string>) => {
  const line = (size: number) => Array.from('#'.repeat(size))
  grid.prependRow(line(grid.width))
  grid.appendRow(line(grid.width))
  grid.appendColumn(line(grid.height))
  grid.prependColumn(line(grid.height))
  return grid
}

const _render = ({
  from,
  end,
}: {
  from: SearchGraph
  end: { coords: Coords }
}) => {
  const cells = $.keys<Point>(from).map($.toCoords)
  const [minY, maxY, minX, maxX] = $.boundaries(cells)
  const width = maxX + 1 - minX
  const height = maxY + 1 - minY
  const handler = ([ci, ri]: Coords) =>
    Object.keys(from).includes(ri + minY + ',' + (ci + minX)) ? '.' : '#'
  const grid = new $.Grid(width, height, handler)

  grid.set(end.coords, 'O')

  return padGrid(grid).render()
}

export const getOxygenDuration = (input: string) => {
  const { graph, end } = discover(input)

  if (!end) {
    throw new Error('Could not find end node')
  }

  const { costs } = $.search.bfs({
    start: end.position,
    toKey: $.toPoint,
    getNext: position =>
      $.bordering(position).filter(next => $.toPoint(next) in graph),
  })

  return Math.max(...Object.values(costs))
}

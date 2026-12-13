import $ from '../../helpers'
import type { Coords, Grid, Point } from '../../types'

type SubGridState = {
  subGrid: Grid<string>
  robot: Coords
  shelter: Coords
  distanceMap: Record<Point, number>
}

const is = (a: Coords, b: Coords | null) => a[0] === b?.[0] && a[1] === b?.[1]

const NEIGHBORING_VECTORS = $.bordering([0, 0])

function getSubGridWallIndices(grid: Grid<string>) {
  const fullWallIndices: number[] = []

  cols: for (let ci = 0; ci < grid.width; ci++) {
    for (let ri = 0; ri < grid.height; ri++) {
      if (grid.get([ri, ci]) !== '#') continue cols
    }
    if (ci !== 0) fullWallIndices.push(ci)
  }

  return fullWallIndices
}

function getDistanceMapToShelter(grid: Grid<string>, shelter: Coords) {
  const frontier = [shelter]
  const distance: Record<Point, number> = { [$.toPoint(shelter)]: 0 }

  while (frontier.length) {
    const curr = frontier.pop()!

    $.bordering(curr)
      .filter(neighbor => grid.get(neighbor) === '.')
      .forEach(next => {
        const nextPoint = $.toPoint(next)
        if (!(nextPoint in distance)) {
          frontier.unshift(next)
          distance[nextPoint] = 1 + distance[$.toPoint(curr)]
        }
      })
  }

  return distance
}

function getSubGrids(grid: Grid<string>) {
  return getSubGridWallIndices(grid).map((wallIndex, index, array) => {
    const subGrid = $.Grid.fromRows(
      grid.rows.map(row =>
        row.slice(array[index - 1] ?? 0, wallIndex + 1).join('')
      )
    )
    const robot = subGrid.findCoords(item => item === '@')
    const shelter = subGrid.findCoords(item => item === 'S')

    if (!robot || !shelter) {
      throw new Error('Incorrect configuration.')
    }

    subGrid.set(robot, '.')
    subGrid.set(shelter, '.')

    return {
      subGrid,
      robot,
      shelter,
      distanceMap: getDistanceMapToShelter(subGrid, shelter),
    }
  })
}

function solveIndividually(subGrids: SubGridState[]) {
  const results = subGrids.map(({ subGrid, robot, shelter }) => {
    const search = $.search.bfs<{ steps: number; position: Coords }>({
      start: { steps: 0, position: robot },
      toKey: state => $.toPoint(state.position),
      isGoal: state => is(state.position, shelter),
      getNext: state =>
        $.bordering(state.position)
          .filter(neighbor => subGrid.get(neighbor) === '.')
          .map(neighbor => ({ steps: state.steps + 1, position: neighbor })),
    })

    if (!search.end) {
      throw new Error('Could not solve sub grid.')
    }

    return search.end.steps
  })

  return $.sum(results)
}

function solveInParallel(subGrids: SubGridState[]) {
  type SearchState = SubGridState[]

  const search = $.search.aStar<SearchState>({
    start: subGrids,
    toKey: state => state.map(grid => $.toPoint(grid.robot)).join(' '),
    isGoal: state => state.every(grid => is(grid.robot, grid.shelter)),
    heuristic: state =>
      Math.max(...state.map(grid => grid.distanceMap[$.toPoint(grid.robot)])),
    getCost: () => 1,
    getNext: state => {
      const next: SearchState[] = []

      NEIGHBORING_VECTORS.forEach(vector => {
        next.push(
          state.map(grid => {
            const next = $.applyVector(grid.robot, vector)
            if (grid.subGrid.get(next) === '.')
              return { ...grid, robot: $.applyVector(grid.robot, vector) }
            else return grid
          })
        )
      })

      return next
    },
  })

  if (!search.end) {
    throw new Error('Could not solve sub grid.')
  }

  return search.getPath().length
}

export const run = (input: string[], part2 = false) => {
  const grids = input.map(string => $.Grid.fromRows(string.split('\n')))
  const solutions = grids.map(grid => {
    const subGrids = getSubGrids(grid)
    return part2 ? solveInParallel(subGrids) : solveIndividually(subGrids)
  })

  return $.product(solutions)
}

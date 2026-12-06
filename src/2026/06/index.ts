import $ from '../../helpers'
import type { Coords } from '../../types'

type Graph = Record<string, string[]>
type Distances = Record<string, Record<string, number>>
type Coordinates = Record<string, Coords>
type Target = '7' | '2026'

function buildGraph(input: string[]) {
  const graph: Record<string, string[]> = {}

  for (const line of input) {
    const [a, b] = line.split('-')
    const rest = b.split(',')

    rest.forEach(l => {
      if (!(a in graph)) graph[a] = [l]
      else graph[a].push(l)
      if (!(l in graph)) graph[l] = [a]
      else graph[l].push(a)
    })
  }

  return graph
}

function getCenterNode(graph: Graph) {
  const candidate: [string | null, number] = [null, Infinity]

  for (const key in graph) {
    const field = getDistanceField(graph, key)
    const max = Math.max(...Object.values(field))

    if (!candidate[0] || max < candidate[1]) {
      candidate[0] = key
      candidate[1] = max
    }
  }

  if (candidate[0] === null) {
    throw new Error('Could not find a center node.')
  }

  return +candidate[0]
}

function getDistanceField(graph: Graph, node: string) {
  const frontier = [node]
  const distance = { [node]: 0 }

  while (frontier.length) {
    const curr = frontier.pop()!
    for (const next of graph[curr])
      if (!(next in distance)) {
        frontier.unshift(next)
        distance[next] = 1 + distance[curr]
      }
  }

  return distance
}

function getActualFirstCoordinates(
  target: Target
): Record<'1' | '2' | '3', Coords> {
  return {
    '1': target === '2026' ? [47, 30] : [11, 20],
    '2': target === '2026' ? [29, 59] : [10, 22],
    '3': target === '2026' ? [56, 35] : [12, 20],
  }
}

function getCorners(graph: Graph) {
  return Object.entries(graph)
    .filter(([_, values]) => values.length === 2)
    .map(([key]) => key)
}

function getCornerPair(distances: Distances, corners: string[]) {
  const pair = $.pairs(corners)
    .sort((a, b) => distances[a[0]][a[1]] - distances[b[0]][b[1]])
    .shift()

  if (!pair) {
    throw new Error('Could not find a pair of corners on the same edge.')
  }

  return [pair[0], pair[1]]
}

function mapOutCornerDistances(graph: Graph, corners: string[]) {
  const distances: Distances = {}
  for (const key of corners) distances[key] = getDistanceField(graph, key)
  return distances
}

function mapOutCoordinates(
  graph: Graph,
  distances: Distances,
  [corner1, corner2]: [string, string]
) {
  const coordinates: Record<string, Coords> = {}
  const gridWidth = distances[corner1][corner2]

  for (const key in graph) {
    const dc1 = distances[corner1]
    const dc2 = distances[corner2]
    const column = (dc1[key] - dc2[key] + gridWidth) / 2
    const row = dc1[key] - column
    coordinates[key] = [column, row]
  }

  return coordinates
}

function computeCoordinates(target: Target, coordinates: Coordinates) {
  const v1: Coords = $.deduceVector(coordinates['3'], coordinates['1'])
  const v2: Coords = $.deduceVector(coordinates['2'], coordinates['1'])

  const actualCoords = getActualFirstCoordinates(target)
  const w1: Coords = $.deduceVector(actualCoords['3'], actualCoords['1'])
  const w2: Coords = $.deduceVector(actualCoords['2'], actualCoords['1'])

  const a1 = v1[0]
  const b1 = v1[1]
  const a2 = v2[0]
  const b2 = v2[1]
  const D = a1 * b2 - a2 * b1
  const R = [(b2 * w1[0] - b1 * w2[0]) / D, (b2 * w1[1] - b1 * w2[1]) / D]
  const C = [(a1 * w2[0] - a2 * w1[0]) / D, (a1 * w2[1] - a2 * w1[1]) / D]

  const jr = coordinates[target][0] - coordinates['1'][0]
  const jc = coordinates[target][1] - coordinates['1'][1]

  return [
    actualCoords['1'][0] + jr * R[0] + jc * C[0],
    actualCoords['1'][1] + jr * R[1] + jc * C[1],
  ].join(',')
}

export const run = (
  input: string[],
  part2 = false,
  target: Target = '2026'
) => {
  const graph: Record<string, string[]> = buildGraph(input)

  if (!part2) {
    return getCenterNode(graph)
  }

  const corners = getCorners(graph)
  const distances = mapOutCornerDistances(graph, corners)
  const [c1, c2] = getCornerPair(distances, corners)
  const coordinates = mapOutCoordinates(graph, distances, [c1, c2])

  return computeCoordinates(target, coordinates)
}

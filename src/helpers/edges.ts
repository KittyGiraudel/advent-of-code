import type { Coords } from '../types'

const edges = (values: Coords[]) => {
  const edges: [Coords, Coords][] = []

  values.forEach((curr, index, array) => {
    edges.push([curr, array[index - 1] ?? array[array.length - 1]])
  })

  return edges
}

export default edges

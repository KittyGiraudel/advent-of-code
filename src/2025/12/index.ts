import $ from '../../helpers'
import type { Grid } from '../../types'

export const run = (input: string[]) => {
  const lines = input.pop()!.split('\n')
  const presents = input.map(block =>
    $.Grid.fromRows(block.split('\n').slice(1))
  )
  const areaPerPiece = input.map(block => $.countInString(block, '#'))

  return lines.filter(line => {
    const [size, list] = line.split(': ')
    const [width, height] = size.split('x').map(Number)
    const expectations = list.split(' ').map(Number)
    const gridArea = width * height
    const presentArea = expectations.reduce(
      (acc, count, index) => acc + count * areaPerPiece[index],
      0
    )
    const presentMaxArea = expectations.reduce(
      (acc, count) => acc + count * (3 * 3),
      0
    )

    // Fast fail: not enough room, regardless of arrangement
    if (presentArea > gridArea) return false

    // Fast success: enough room, even without arranging cleverly
    if (gridArea >= presentMaxArea) return true

    // Otherwise, have to figure out whether it can fit
    // Note: the input is crafted in such a way that it is actually never needed (except for the
    // sample), so the code below is technically unreachable.
    //
    // Nevertheless, I found this interesting approach on Reddit which uses the “Mutilated
    // chessboard problem” to figure out whether a combination *could* be found (which is all we
    // care about). The core concept relies on the fact that for a given checkered board, there are
    // as many white tiles than black tiles. By “coloring” each 3x3 present grid, we can check
    // whether we ultimately have more black or white tiles than expected (half the region area).
    // See: https://www.reddit.com/r/adventofcode/comments/1pkje0o/comment/ntlv1h3/?utm_source=share&utm_medium=web3x&utm_name=web3xcss&utm_term=1&utm_content=share_button
    // See: https://topaz.github.io/paste/#XQAAAQDACAAAAAAAAAAzHIoib6rQUUxzjmreOSbsQ+FEDwxROkkSHGUS5YyL/jzOQpJsYAEBw2hUd9b5ff7j5W+8vjBSKbYSLcGVgR3ST2YV5QPPABCPF1imq/4lhMoBHdEzC5ut6ZfbxYSDKX6iHN8hp+Fz/ccKiPzHgULGjmykP4NvsF0G7I9c2cjBcCc0LmBi7slzzHQwah5NoKoU+NQQewlmtEMN15IVGo+QLjbGrhKG6dgGX3eRtYfVfZMFNclXm8udMgQlunhb7L1e8kGnAsO8qY5iYWJDnHRcYn1ZeGuFzQGJV+eVhZEfiCg/TOoGnfXUZDZ2HnnbQ65R43svHpAPTDEIB3RGUnTjmeN9p5PlYkMfjIfUdPx8uyhHD3KQ1njupSi9MYaSOtuLxInaAjcAlMOFXH8zwrUjh832xP5g3Te1oD38f1/3QeN7Po2u7BMo2uXViOk0KReqUOKF8rxBOVrLK+W/4UWDV9MOUaEassJEI7XG46XdWmz1BH/6+KilaohyzASnLjcNmNNsDqxhT1A7cT8sY6SB2vDlxhoi0XfkSma8X2w5C7A5V5mGim5HTD/gK6ZhgowYgMwPrsRlS3g0NW/N/8SnALvI6hKXsotPsSuQXSx8Q4ZcMUbJGMeFMzb5pR5lyl6mLueaizX8nwjG67ZF17q7py2kGcAy3E8HaaqbTJFFWLiTZiV7sCvyWdSaskuQQnEy8RpKejlkixL9SRYnJWfWCRTli+N7nrvDbyK8uqGBXrAfR88UTpwz+8luI/WKHYf24/0wvcxzN+OYtWcPWt7+/XfbMb1thW/uHjbhhOFRJGkM7uDs0uVS3m/CI1gxf2LpuR9k0PWPC8U/WvNX4MyyIjJzuwp2/XCdfPwohRAOFxb5wWfXXo8axbRodJFf8Z76c333Xn3K3dQuqF0XSpyGVTKIxu3Tr3GWyw7qH9K4aeM/1F2+7Zhv5Xcf0ZQJoH8ufMT2nC2xtkmG/F7P7NIIwlj19W583JjIIaIMsvEWtGOgrsq58KUIwOm7tebv71NuJsiWXB68SbOI9dHEwZHQi05mHG5EshjCusRTksDnBhIjKr5B5sjgmlbjTecTiGJvKFBlpJrVJTd8bP852iy1I83GYtQBDbV28y71Q8Y98dJAgSzWpqvnUGhlzboQGI6b4iAvHPzP95LHo9nwQgAAyVqPPv+WrP/OSu7I4a7bVDw9cMokc/GdlLf8rqdFKUvqgugrG9PyKoF9SiDO59r8ETaoZNsq3f62XyKpTXD87Kibn3KvOfjXZDMlS6Fq94kERIS6HPhHCCX/uEj9PKpLOXiqlRn7dYYceFmahITMfGRCXgMDbYExmPYUAygNvwPcQa4P5qO7f/95W5EA
    // See: https://en.wikipedia.org/wiki/Mutilated_chessboard_problem

    const colorExpectation = Math.floor(gridArea / 2)
    const counters = { white: 0, black: 0 }

    for (let index = 0; index < expectations.length; index++) {
      const count = expectations[index]
      if (count === 0) continue
      const { white, black } = colorPresentGrid(presents[index])
      counters.white += count * white
      counters.black += count * black
    }

    // If at some point, we have produced more tiles of a given color than the expectation, this
    // configuration cannot be valid.
    if (
      counters.white >= colorExpectation ||
      counters.black >= colorExpectation
    )
      return false
    return true
  }).length
}

function colorPresentGrid(grid: Grid<string>) {
  const counters = { white: 0, black: 0 }
  let flip = true

  grid.forEach(
    cell => cell === '#' && counters[(flip = !flip) ? 'white' : 'black']++
  )

  return counters
}

// Generates the README tile grid and the day images in Media/.
// Port of https://github.com/LiquidFun/aoc_tiles. Wide lines follow Pillow's
// polygon fill so the check marks and crosses match the previous tiles.

import { createCanvas, GlobalFonts, ImageData } from '@napi-rs/canvas'
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const scriptDir = path.dirname(fileURLToPath(import.meta.url))
const aocDir = path.resolve(scriptDir, '..')
const imageDir = path.join(aocDir, 'Media')
const readmePath = path.join(aocDir, 'README.md')
const sessionCookiePath = path.join(aocDir, 'session.cookie')
const cacheDir = path.join(scriptDir, '.aoc_tiles_cache')

const createAllDays = false
const showCheckmarkInsteadOfTimeRank = true
const yearPattern = /^\d{4}$/
const dayPattern = /^\d{2}$/

const tileWidth = 200
const tileHeight = 100
const tileWidthPx = '161px'
const stripeWidth = 20
const notCompleted: Rgb = [0x33, 0x33, 0x33]
const extensionToColor: Record<string, Rgb> = {
  '.ts': [0xff, 0x36, 0x70],
}

const mainFont = 'Paytone One'
const monoFont = 'Source Code Pro'
const personalLeaderboardUrl =
  'https://adventofcode.com/{year}/leaderboard/self'
const userAgent =
  'https://github.com/LiquidFun/adventofcode by Brutenis Gliwa'
const tilesBegin = '<!-- AOC TILES BEGIN -->'
const tilesEnd = '<!-- AOC TILES END -->'

type Rgb = [number, number, number]

type DayScores = {
  time1: string | null
  rank1: string | null
  score1: string | null
  time2: string | null
  rank2: string | null
  score2: string | null
}

type Edge = {
  xmin: number
  xmax: number
  ymin: number
  ymax: number
  dx: number
  x0: number
  y0: number
}

const mainFontPath = path.join(scriptDir, 'fonts/PaytoneOne.ttf')
const monoFontPath = path.join(scriptDir, 'fonts/SourceCodePro-Regular.otf')
if (!GlobalFonts.registerFromPath(mainFontPath, mainFont)) {
  throw new Error(`Could not load ${mainFontPath}`)
}
if (!GlobalFonts.registerFromPath(monoFontPath, monoFont)) {
  throw new Error(`Could not load ${monoFontPath}`)
}

const textCanvas = createCanvas(tileWidth, tileHeight)
const textContext = textCanvas.getContext('2d')

const darker = ([red, green, blue]: Rgb): Rgb => [
  red - 10,
  green - 10,
  blue - 10,
]

const readU16 = (data: Buffer, offset: number) => data.readUInt16BE(offset)
const readI16 = (data: Buffer, offset: number) => data.readInt16BE(offset)

const fontTable = (data: Buffer, tag: string) => {
  const count = readU16(data, 4)
  for (let index = 0; index < count; index++) {
    const offset = 12 + index * 16
    if (data.toString('latin1', offset, offset + 4) !== tag) continue
    const start = data.readUInt32BE(offset + 8)
    const length = data.readUInt32BE(offset + 12)
    return data.subarray(start, start + length)
  }
  return null
}

// Pillow anchors text on FreeType's pixel-ceiled ascender, which is not the
// same y as Skia's font bounding box.
const ascenderCache = new Map<string, { unitsPerEm: number; ascender: number }>()

const fontAscender = (file: string) => {
  const cached = ascenderCache.get(file)
  if (cached) return cached
  const data = readFileSync(file)
  const head = fontTable(data, 'head')
  const hhea = fontTable(data, 'hhea')
  if (!head || !hhea) throw new Error(`Could not read metrics from ${file}`)
  let ascender = readI16(hhea, 4)
  const os2 = fontTable(data, 'OS/2')
  if (os2 && os2.length >= 70 && (readU16(os2, 62) & 128) !== 0) {
    ascender = readI16(os2, 68)
  }
  const metrics = { unitsPerEm: readU16(head, 18), ascender }
  ascenderCache.set(file, metrics)
  return metrics
}

const divFix = (numerator: number, denominator: number) =>
  Math.trunc((numerator * 65536 + Math.trunc(denominator / 2)) / denominator)

const mulFix = (value: number, scale: number) =>
  Math.trunc((value * scale + 0x8000) / 65536)

const pillowAscent = (file: string, size: number) => {
  const { unitsPerEm, ascender } = fontAscender(file)
  const raw = mulFix(ascender, divFix(size * 64, unitsPerEm))
  return Math.ceil(raw / 64)
}

const roundUp = (value: number) =>
  value >= 0 ? Math.floor(value + 0.5) : -Math.floor(Math.abs(value) + 0.5)

const roundDown = (value: number) =>
  value >= 0 ? Math.ceil(value - 0.5) : -Math.ceil(Math.abs(value) - 0.5)

const roundf = (value: number) =>
  value >= 0 ? Math.floor(value + 0.5) : -Math.floor(-value + 0.5)

const pixelIndex = (x: number, y: number) => (y * tileWidth + x) * 4

const paint = (pixels: Uint8ClampedArray, x: number, y: number, color: Rgb) => {
  const index = pixelIndex(x, y)
  pixels[index] = color[0]
  pixels[index + 1] = color[1]
  pixels[index + 2] = color[2]
  pixels[index + 3] = 255
}

const hline = (
  pixels: Uint8ClampedArray,
  x0: number,
  y: number,
  x1: number
) => {
  if (y < 0 || y >= tileHeight) return
  if (x0 < 0) x0 = 0
  else if (x0 >= tileWidth) return
  if (x1 < 0) return
  else if (x1 >= tileWidth) x1 = tileWidth - 1
  for (let x = x0; x <= x1; x++) paint(pixels, x, y, [255, 255, 255])
}

const point = (pixels: Uint8ClampedArray, x: number, y: number) => {
  if (x < 0 || y < 0 || x >= tileWidth || y >= tileHeight) return
  hline(pixels, x, y, x)
}

// Pillow's 1px stroke, including the final point that draw_lines adds back.
const drawThinLine = (
  pixels: Uint8ClampedArray,
  x0: number,
  y0: number,
  x1: number,
  y1: number
) => {
  let x = x0
  let y = y0
  let dy = y1 - y0
  let ys = 1
  if (dy < 0) {
    dy = -dy
    ys = -1
  } else if (dy === 0) {
    if (x1 > x0) hline(pixels, x0, y0, x1 - 1)
    else if (x0 > x1) hline(pixels, x1 + 1, y0, x0)
    point(pixels, x1, y1)
    return
  }

  let dx = x1 - x0
  let xs = 1
  if (dx < 0) {
    dx = -dx
    xs = -1
  }

  if (dx === 0) {
    for (let i = 0; i < dy; i++) {
      point(pixels, x, y)
      y += ys
    }
  } else if (dx > dy) {
    const steps = dx
    const dy2 = dy + dy
    let error = dy2 - dx
    const dx2 = dx + dx
    for (let i = 0; i < steps; i++) {
      point(pixels, x, y)
      if (error >= 0) {
        y += ys
        error -= dx2
      }
      error += dy2
      x += xs
    }
  } else {
    const steps = dy
    const dx2 = dx + dx
    let error = dx2 - dy
    const dy2 = dy + dy
    for (let i = 0; i < steps; i++) {
      point(pixels, x, y)
      if (error >= 0) {
        x += xs
        error -= dy2
      }
      error += dx2
      y += ys
    }
  }
  point(pixels, x1, y1)
}

const addEdge = (x0: number, y0: number, x1: number, y1: number): Edge => ({
  xmin: Math.min(x0, x1),
  xmax: Math.max(x0, x1),
  ymin: Math.min(y0, y1),
  ymax: Math.max(y0, y1),
  dx: y0 === y1 ? 0 : Math.fround(Math.fround(x1 - x0) / (y1 - y0)),
  x0,
  y0,
})

const intersection = (edge: Edge, y: number) =>
  Math.fround(Math.fround((y - edge.y0) * edge.dx) + edge.x0)

const fillPolygon = (pixels: Uint8ClampedArray, edges: Edge[]) => {
  if (edges.length === 0) return
  let yMin = tileHeight - 1
  let yMax = 0
  const active: Edge[] = []
  for (const edge of edges) {
    yMin = Math.min(yMin, edge.ymin)
    yMax = Math.max(yMax, edge.ymax)
    if (edge.ymin === edge.ymax) {
      hline(pixels, edge.xmin, edge.ymin, edge.xmax)
      continue
    }
    active.push(edge)
  }
  if (yMin < 0) yMin = 0
  if (yMax > tileHeight) yMax = tileHeight

  for (let y = yMin; y <= yMax; y++) {
    const xs: number[] = []
    for (let index = 0; index < active.length; index++) {
      const current = active[index]!
      if (y < current.ymin || y > current.ymax) continue
      xs.push(intersection(current, y))
      if (y === current.ymax && y < yMax) {
        xs.push(xs.at(-1)!)
      } else if (
        (y === current.ymin || y === current.ymax) &&
        current.dx !== 0
      ) {
        for (let otherIndex = 0; otherIndex < index; otherIndex++) {
          const other = active[otherIndex]!
          if ((y !== other.ymin && y !== other.ymax) || other.dx === 0) {
            continue
          }
          if (roundf(xs.at(-1)!) !== roundf(intersection(other, y))) continue
          const offset = y === current.ymax ? -1 : 1
          const adjacent = intersection(current, y + offset)
          if (y + offset < other.ymin || y + offset > other.ymax) break
          const adjacentOther = intersection(other, y + offset)
          const last = xs.at(-1)!
          if (last > adjacent + 1 && last > adjacentOther + 1) {
            xs[xs.length - 1] = roundf(Math.max(adjacent, adjacentOther)) + 1
          } else if (last < adjacent - 1 && last < adjacentOther - 1) {
            xs[xs.length - 1] = roundf(Math.min(adjacent, adjacentOther)) - 1
          }
          break
        }
      }
    }
    xs.sort((left, right) => left - right)
    for (let index = 1; index < xs.length; index += 2) {
      hline(pixels, roundUp(xs[index - 1]!), y, roundDown(xs[index]!))
    }
  }
}

const drawWideLine = (
  pixels: Uint8ClampedArray,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  width: number
) => {
  const dx = x1 - x0
  const dy = y1 - y0
  if (dx === 0 && dy === 0) {
    point(pixels, x0, y0)
    return
  }
  const span = Math.hypot(dx, dy)
  const half = (width - 1) / 2
  const ratioMax = roundUp(half) / span
  const ratioMin = roundDown(half) / span
  const dxMin = roundDown(ratioMin * dy)
  const dxMax = roundDown(ratioMax * dy)
  const dyMin = roundDown(ratioMin * dx)
  const dyMax = roundDown(ratioMax * dx)
  const vertices: Array<[number, number]> = [
    [x0 - dxMin, y0 + dyMax],
    [x1 - dxMin, y1 + dyMax],
    [x1 + dxMax, y1 - dyMin],
    [x0 + dxMax, y0 - dyMin],
  ]
  fillPolygon(
    pixels,
    vertices.map((vertex, index) => {
      const next = vertices[(index + 1) % vertices.length]!
      return addEdge(vertex[0], vertex[1], next[0], next[1])
    })
  )
}

const drawLine = (
  pixels: Uint8ClampedArray,
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  width: number
) => {
  if (width <= 1) drawThinLine(pixels, x0, y0, x1, y1)
  else drawWideLine(pixels, x0, y0, x1, y1, width)
}

const fillStripes = (
  pixels: Uint8ClampedArray,
  colors: Rgb[],
  fillOnlyHalf: boolean
) => {
  for (let y = 0; y < tileHeight; y++) {
    for (let x = 0; x < tileWidth; x++) {
      if (fillOnlyHalf && x / tileWidth + y / tileHeight > 1) continue
      const color = colors[Math.floor((x + y) / stripeWidth) % colors.length]!
      paint(pixels, x, y, color)
    }
  }
}

const blendText = (pixels: Uint8ClampedArray, source: Uint8ClampedArray) => {
  for (let index = 0; index < source.length; index += 4) {
    const alpha = source[index + 3] ?? 0
    if (alpha === 0) continue
    const coverage = alpha / 255
    const keep = 1 - coverage
    pixels[index] = Math.round(
      (source[index] ?? 0) * coverage + (pixels[index] ?? 0) * keep
    )
    pixels[index + 1] = Math.round(
      (source[index + 1] ?? 0) * coverage + (pixels[index + 1] ?? 0) * keep
    )
    pixels[index + 2] = Math.round(
      (source[index + 2] ?? 0) * coverage + (pixels[index + 2] ?? 0) * keep
    )
    pixels[index + 3] = 255
  }
}

const drawLabel = (
  pixels: Uint8ClampedArray,
  text: string,
  x: number,
  y: number,
  size: number,
  family: string,
  fontFile: string
) => {
  textContext.clearRect(0, 0, tileWidth, tileHeight)
  textContext.font = `${size}px "${family}"`
  textContext.fillStyle = '#ffffff'
  textContext.textAlign = 'left'
  textContext.textBaseline = 'alphabetic'
  textContext.fillText(text, x, y + pillowAscent(fontFile, size))
  blendText(pixels, textContext.getImageData(0, 0, tileWidth, tileHeight).data)
}

const background = (
  languages: string[],
  part1Completed: boolean,
  part2Completed: boolean
) => {
  const pixels = new Uint8ClampedArray(tileWidth * tileHeight * 4)
  const gray = [notCompleted, darker(notCompleted)]
  fillStripes(pixels, gray, false)
  const colors = languages.map(language => extensionToColor[language]!)
  if (colors.length === 1) colors.push(darker(colors[0]!))
  if (colors.length > 0 && part1Completed) {
    fillStripes(pixels, colors, !part2Completed)
  }
  return pixels
}

const formatTime = (time: string) => {
  const normalized = time.replaceAll('&gt;', '>')
  if (normalized.includes('>')) return normalized.padStart(5, ' ')
  const [hours, minutes, seconds] = normalized.split(':')
  const formatted =
    Number(hours) >= 1
      ? `>${hours}h`
      : `${minutes!.padStart(2, '0')}:${seconds!.padStart(2, '0')}`
  return formatted.padStart(5, ' ')
}

export const renderDayTile = (
  day: string,
  languages: string[],
  dayScores: DayScores | null
): Buffer => {
  const pixels = background(
    languages,
    dayScores != null,
    dayScores != null && dayScores.time2 != null
  )
  drawLabel(pixels, 'Day', 3, -5, 20, mainFont, mainFontPath)
  drawLabel(pixels, day, 1, -10, 75, mainFont, mainFontPath)
  const languageLabel = languages.join(' ')
  if (languageLabel) {
    const size = Math.max(
      6,
      Math.trunc(18 - Math.max(0, languageLabel.length - 8) * 1.3)
    )
    drawLabel(pixels, languageLabel, 0, 74, size, monoFont, monoFontPath)
  }

  for (const part of [1, 2] as const) {
    const y = part === 2 ? 50 : 0
    const time = part === 1 ? dayScores?.time1 : dayScores?.time2
    const rank = part === 1 ? dayScores?.rank1 : dayScores?.rank2
    drawLabel(pixels, `P${part} `, 104, -5 + y, 25, mainFont, mainFontPath)
    if (dayScores != null && time != null) {
      if (showCheckmarkInsteadOfTimeRank) {
        drawLine(pixels, 160, 35 + y, 150, 25 + y, 2)
        drawLine(pixels, 160, 35 + y, 180, 15 + y, 2)
        continue
      }
      drawLabel(pixels, 'time', 105, 25 + y, 10, monoFont, monoFontPath)
      drawLabel(pixels, 'rank', 105, 35 + y, 10, monoFont, monoFontPath)
      drawLabel(pixels, formatTime(time), 143, 3 + y, 18, monoFont, monoFontPath)
      drawLabel(
        pixels,
        `${rank ?? 'None'}`.padStart(6, ' '),
        133,
        23 + y,
        18,
        monoFont,
        monoFontPath
      )
    } else {
      drawLine(pixels, 155, 15 + y, 175, 35 + y, 2)
      drawLine(pixels, 155, 35 + y, 175, 15 + y, 2)
    }
  }

  drawLine(pixels, 100, 5, 100, 95, 1)
  drawLine(pixels, 105, 50, 195, 50, 1)

  const canvas = createCanvas(tileWidth, tileHeight)
  const context = canvas.getContext('2d')
  context.putImageData(new ImageData(pixels, tileWidth, tileHeight), 0, 0)
  return canvas.toBuffer('image/png')
}

const listDirectories = (directory: string, pattern: RegExp) =>
  readdirSync(directory, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && pattern.test(entry.name))
    .map(entry => entry.name)
    .sort()

const findSolutionFiles = (directory: string): string[] => {
  const files: string[] = []
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...findSolutionFiles(fullPath))
    else if (entry.isFile() && entry.name === 'index.ts') files.push(fullPath)
  }
  return files
}

const solutionPathsByYear = () => {
  const years = new Map<number, Map<number, string[]>>()
  const yearNames = listDirectories(path.join(aocDir, 'src'), yearPattern)
  for (const yearName of yearNames.reverse()) {
    const days = new Map<number, string[]>()
    for (const dayName of listDirectories(
      path.join(aocDir, 'src', yearName),
      dayPattern
    )) {
      const solutions = findSolutionFiles(
        path.join(aocDir, 'src', yearName, dayName)
      )
        .sort()
        .map(solution => path.relative(aocDir, solution).split(path.sep).join('/'))
      days.set(Number(dayName), solutions)
    }
    years.set(Number(yearName), days)
  }
  return years
}

const emptyScores = (
  time1: string | null,
  rank1: string | null = null,
  score1: string | null = null,
  time2: string | null = null,
  rank2: string | null = null,
  score2: string | null = null
): DayScores => ({ time1, rank1, score1, time2, rank2, score2 })

export const parseLeaderboard = (html: string) => {
  if (html.includes("You haven't collected any stars... yet.")) {
    return new Map<number, DayScores>()
  }
  const tables = [...html.matchAll(/<pre>([\s\S]*?)<\/pre>/g)].map(
    match => match[1] ?? ''
  )
  if (tables.length !== 1) {
    throw new Error(
      `Found ${tables.length === 0 ? 'no' : 'more than one'} leaderboard?!`
    )
  }
  const leaderboard = new Map<number, DayScores>()
  const table = tables[0]!.replace(/<[^>]+>/g, '')
  for (const line of table.split('\n')) {
    const cells = line.trim().split(/\s+/)
    if (!cells[0] || !/^\d+$/.test(cells[0])) continue
    const scores = cells.slice(1).map(cell => (cell === '-' ? null : cell))
    const day = Number(cells[0])
    if (scores.length === 6 || scores.length === 3) {
      leaderboard.set(
        day,
        emptyScores(
          scores[0] ?? null,
          scores[1] ?? null,
          scores[2] ?? null,
          scores[3] ?? null,
          scores[4] ?? null,
          scores[5] ?? null
        )
      )
    } else if (scores.length === 1 || scores.length === 2) {
      leaderboard.set(day, emptyScores(scores[0] ?? null, null, null, scores[1] ?? null))
    } else {
      throw new Error(
        `Number of scores for day ${day} (${scores.join(', ')}) is not 1, 2, 3, or 6.`
      )
    }
  }
  return leaderboard
}

const isFullyFilled = (leaderboard: Map<number, DayScores>) =>
  [...leaderboard.values()].every(day =>
    [day.time1, day.rank1, day.score1, day.time2, day.rank2, day.score2].every(
      value => value != null
    )
  )

const requestLeaderboard = async (year: number) => {
  const cachePath = path.join(cacheDir, `leaderboard${year}.html`)
  if (existsSync(cachePath)) {
    const cached = parseLeaderboard(readFileSync(cachePath, 'utf8'))
    if (isFullyFilled(cached)) return cached
  }
  if (!existsSync(sessionCookiePath)) {
    throw new Error(`Missing AoC session cookie at ${sessionCookiePath}`)
  }
  const session = readFileSync(sessionCookiePath, 'utf8').trim()
  const response = await fetch(
    personalLeaderboardUrl.replace('{year}', String(year)),
    {
      headers: {
        'User-Agent': userAgent,
        Cookie: `session=${session}`,
      },
    }
  )
  const html = await response.text()
  mkdirSync(cacheDir, { recursive: true })
  writeFileSync(cachePath, html)
  if (!response.ok) {
    throw new Error(`Leaderboard request for ${year} failed (${response.status})`)
  }
  return parseLeaderboard(html)
}

const languagesFor = (solutions: string[]) => {
  const languages: string[] = []
  for (const solution of solutions) {
    const extension = path.posix.extname(solution)
    if (extension in extensionToColor && !languages.includes(extension)) {
      languages.push(extension)
    }
  }
  return languages
}

const dayStatus = (dayScores: DayScores | null) => {
  if (dayScores?.time1 == null) return 'Incomplete'
  return dayScores.time2 != null ? 'Complete' : 'Partially complete'
}

const renderYear = (
  year: number,
  dayToSolutions: Map<number, string[]>,
  leaderboard: Map<number, DayScores>
) => {
  const lines: string[] = []
  const stars = [...leaderboard.values()].reduce(
    (total, day) =>
      total + (day.time1 != null ? 1 : 0) + (day.time2 != null ? 1 : 0),
    0
  )
  lines.push('<h1 align="center">', `  ${year} - ${stars} ⭐`, '</h1>')

  const knownDays = [
    ...dayToSolutions.keys(),
    ...leaderboard.keys(),
  ]
  if (!createAllDays && knownDays.length === 0) {
    console.log('Current year has no solutions!')
    return lines.join('\n')
  }
  const maxDay = createAllDays ? 25 : Math.max(...knownDays)
  const orderedDays = [...dayToSolutions.keys()].sort((left, right) => left - right)
  for (let day = 1; day <= maxDay; day++) {
    if (!orderedDays.includes(day)) orderedDays.push(day)
  }

  for (const day of orderedDays) {
    const solutions = dayToSolutions.get(day) ?? []
    const dayScores = leaderboard.get(day) ?? null
    const languages = languagesFor(solutions)
    const dayLabel = String(day).padStart(2, '0')
    const yearLabel = String(year).padStart(4, '0')
    const imagePath = path.join(imageDir, yearLabel, `${dayLabel}.png`)
    mkdirSync(path.dirname(imagePath), { recursive: true })
    writeFileSync(imagePath, renderDayTile(dayLabel, languages, dayScores))

    const href = solutions[0] ?? 'None'
    const imageSrc = `Media/${yearLabel}/${dayLabel}.png`
    const alt = `Day ${day} ${year}: ${dayStatus(dayScores)}`
    lines.push(
      `<a href="${href}">`,
      `  <img src="${imageSrc}" alt="${alt}" width="${tileWidthPx}">`,
      '</a>'
    )
  }
  return lines.join('\n')
}

const writeReadme = (html: string) => {
  const readme = readFileSync(readmePath, 'utf8')
  const pattern = new RegExp(`${tilesBegin}[\\s\\S]*?${tilesEnd}`)
  if (!pattern.test(readme)) {
    throw new Error(`README is missing ${tilesBegin} / ${tilesEnd}`)
  }
  writeFileSync(
    readmePath,
    readme.replace(pattern, `${tilesBegin}\n${html}\n${tilesEnd}`)
  )
}

const main = async () => {
  const sections: string[] = []
  for (const [year, days] of solutionPathsByYear()) {
    console.log(`=== Generating table for year ${year} ===`)
    sections.push(await renderYear(year, days, await requestLeaderboard(year)))
  }
  writeReadme(sections.join('\n'))
}

const entry = process.argv[1]
if (entry && import.meta.url === pathToFileURL(path.resolve(entry)).href) {
  main().catch((error: unknown) => {
    console.error(error)
    process.exitCode = 1
  })
}

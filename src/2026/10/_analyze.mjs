import { readFileSync } from 'node:fs'

const DIRS = [
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
]
const NAME = ['N', 'S', 'W', 'E']

function subsOf(rows) {
  const walls = []
  for (let c = 0; c < rows[0].length; c++) {
    let full = true
    for (let r = 0; r < rows.length; r++) if (rows[r][c] !== '#') full = false
    if (full && c !== 0) walls.push(c)
  }
  return walls.map((wall, i, arr) => {
    const start = arr[i - 1] ?? 0
    return rows.map(row => row.slice(start, wall + 1))
  })
}

function build(sub) {
  const open = new Map()
  const cells = []
  let start = 0
  let goal = 0
  for (let r = 0; r < sub.length; r++) {
    for (let c = 0; c < sub[0].length; c++) {
      const ch = sub[r][c]
      if (ch === '#') continue
      open.set(`${r},${c}`, cells.length)
      cells.push([r, c])
      if (ch === '@') start = cells.length - 1
      if (ch === 'S') goal = cells.length - 1
    }
  }
  const flat = new Int16Array(cells.length * 4)
  for (let s = 0; s < cells.length; s++) {
    const [r, c] = cells[s]
    for (let d = 0; d < 4; d++) {
      const [dr, dc] = DIRS[d]
      flat[s * 4 + d] = open.get(`${r + dr},${c + dc}`) ?? s
    }
  }
  return { flat, start, goal, n: cells.length, open, cells }
}

function combos(R, k) {
  const out = []
  const cur = []
  const rec = s => {
    if (cur.length === k) {
      out.push(cur.slice())
      return
    }
    for (let i = s; i < R; i++) {
      cur.push(i)
      rec(i + 1)
      cur.pop()
    }
  }
  rec(0)
  return out
}

function buildPDB(robots, k) {
  const R = robots.length
  const N = robots[0].n
  const groups = combos(R, k)
  const span = N ** k
  const table = new Int16Array(groups.length * span)
  table.fill(-1)
  for (let gi = 0; gi < groups.length; gi++) {
    const idx = groups[gi]
    const off = gi * span
    const base = []
    let b = 1
    for (let i = 0; i < k; i++) {
      base.push(b)
      b *= N
    }
    const goal = idx.reduce((sum, robot, i) => sum + robots[robot].goal * base[i], 0)
    const q = new Int32Array(span)
    let qh = 0
    let qt = 0
    q[qt++] = goal
    table[off + goal] = 0
    const pos = new Int16Array(k)
    while (qh < qt) {
      const cur = q[qh++]
      const d0 = table[off + cur]
      let x = cur
      for (let i = 0; i < k; i++) {
        pos[i] = x % N
        x = (x - pos[i]) / N
      }
      for (let d = 0; d < 4; d++) {
        const choices = []
        for (let i = 0; i < k; i++) {
          const here = pos[i]
          const opts = []
          const flat = robots[idx[i]].flat
          if (flat[here * 4 + d] === here) opts.push(here)
          for (let prev = 0; prev < N; prev++) {
            if (prev !== here && flat[prev * 4 + d] === here) opts.push(prev)
          }
          choices.push(opts)
        }
        const rec = (i, acc) => {
          if (i === k) {
            if (table[off + acc] === -1) {
              table[off + acc] = d0 + 1
              q[qt++] = acc
            }
            return
          }
          for (const opt of choices[i]) rec(i + 1, acc + opt * base[i])
        }
        rec(0, 0)
      }
    }
  }
  return { groups, table, span, N, k }
}

function hOf(pdb, pos) {
  const { groups, table, span, N, k } = pdb
  const pow = [1, N, N * N, N ** 3, N ** 4]
  let h = 0
  for (let g = 0; g < groups.length; g++) {
    const idx = groups[g]
    let key = 0
    for (let i = 0; i < k; i++) key += pos[idx[i]] * pow[i]
    const d = table[g * span + key]
    if (d > h) h = d
  }
  return h
}

function astar(robots, pdb) {
  const R = robots.length
  const N = robots[0].n
  const base = [1]
  for (let i = 1; i < R; i++) base.push(base[i - 1] * N)
  const pack = pos => {
    let n = 0
    for (let i = 0; i < R; i++) n += pos[i] * base[i]
    return n
  }
  const startPos = robots.map(r => r.start)
  const start = pack(startPos)
  const goal = pack(robots.map(r => r.goal))
  const best = new Map([[start, 0]])
  const parent = new Map([[start, null]])
  const buckets = []
  const pos = new Int16Array(R)
  const np = new Int16Array(R)
  const unpack = (key, into) => {
    for (let i = 0; i < R; i++) {
      into[i] = Number(key % N)
      key = (key - into[i]) / N
    }
  }
  unpack(start, pos)
  buckets[hOf(pdb, pos)] = [start]
  let expanded = 0
  for (let f = hOf(pdb, startPos); f < 500; f++) {
    const bucket = buckets[f]
    if (!bucket) continue
    for (let bi = 0; bi < bucket.length; bi++) {
      const cur = bucket[bi]
      unpack(cur, pos)
      const g = best.get(cur)
      if (g !== f - hOf(pdb, pos)) continue
      expanded++
      if (cur === goal) {
        const moves = []
        let k = cur
        while (parent.get(k)) {
          const [pk, dir] = parent.get(k)
          moves.push(dir)
          k = pk
        }
        moves.reverse()
        return { length: g, expanded, moves }
      }
      for (let d = 0; d < 4; d++) {
        let changed = false
        for (let r = 0; r < R; r++) {
          const nxt = robots[r].flat[pos[r] * 4 + d]
          np[r] = nxt
          if (nxt !== pos[r]) changed = true
        }
        if (!changed) continue
        const nk = pack(np)
        const ng = g + 1
        const prev = best.get(nk)
        if (prev !== undefined && prev <= ng) continue
        best.set(nk, ng)
        parent.set(nk, [cur, d])
        const nf = ng + hOf(pdb, np)
        if (!buckets[nf]) buckets[nf] = []
        buckets[nf].push(nk)
      }
    }
  }
  return { length: null, expanded }
}

function replay(robots, moves) {
  const pos = robots.map(r => r.start)
  for (const d of moves) {
    for (let i = 0; i < robots.length; i++) pos[i] = robots[i].flat[pos[i] * 4 + d]
  }
  return pos.every((p, i) => p === robots[i].goal)
}

function forwardDist(robots, idx, from) {
  const k = idx.length
  const N = robots[0].n
  const span = N ** k
  const dist = new Int32Array(span).fill(-1)
  const base = [1]
  for (let i = 1; i < k; i++) base.push(base[i - 1] * N)
  const pack = p => idx.reduce((s, r, i) => s + p[i] * base[i], 0)
  const start = pack(from)
  const goal = pack(idx.map(r => robots[r].goal))
  const q = [start]
  dist[start] = 0
  const pos = new Int16Array(k)
  let qh = 0
  while (qh < q.length) {
    const cur = q[qh++]
    if (cur === goal) return dist[cur]
    let x = cur
    for (let i = 0; i < k; i++) {
      pos[i] = x % N
      x = (x - pos[i]) / N
    }
    for (let d = 0; d < 4; d++) {
      let nk = 0
      let changed = false
      for (let i = 0; i < k; i++) {
        const nxt = robots[idx[i]].flat[pos[i] * 4 + d]
        if (nxt !== pos[i]) changed = true
        nk += nxt * base[i]
      }
      if (!changed || dist[nk] !== -1) continue
      dist[nk] = dist[cur] + 1
      q.push(nk)
    }
  }
  return null
}

function rows(block) {
  return block
    .split('\n')
    .map(r => r.trim())
    .filter(Boolean)
}

const sample = `
###################
#@#...#@....#@....#
#.#.#.#.###.#.#####
#...#.#.#.#.#.#...#
#.#####.#.#.#.#.#.#
#....S#...#S#...#S#
###################

#########################
#@..#.#@....#@..#.#@....#
#.###.#.#####.#.#.#####.#
#.....#.#...#.#.#.#.#...#
#####.#.#.###.###.#.#.###
#....S#....S#....S#....S#
#########################

#########################
#@..#...#@....#.#@......#
#.#.#.#.#.#####.#.#.#####
#.#...#.#.#.....#.#.....#
#.#######.#.###.#.#####.#
#...#...#.#...#.#.#...#.#
#.#.#.###.###.#.#.###.#.#
#.#....S#.....#S#...#..S#
#########################
`
  .trim()
  .split(/\n\s*\n/)

const expect = [21, 16, 34]
for (let i = 0; i < sample.length; i++) {
  const robots = subsOf(rows(sample[i])).map(build)
  const pdb = buildPDB(robots, Math.min(2, robots.length))
  const result = astar(robots, pdb)
  console.log(
    'sample',
    i,
    'len',
    result.length,
    'expect',
    expect[i],
    'expanded',
    result.expanded,
    'replay',
    replay(robots, result.moves),
    'h',
    hOf(pdb, robots.map(r => r.start))
  )
}

const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf8')
  .trim()
  .split(/\n\s*\n/)
const wide = subsOf(rows(input[1])).map(build)
const pdb = buildPDB(wide, 3)
let mismatches = 0
for (const idx of combos(wide.length, 3)) {
  const from = idx.map(r => wide[r].start)
  const fwd = forwardDist(wide, idx, from)
  const packed = from[0] + from[1] * 17 + from[2] * 289
  // find group index
  const groups = pdb.groups
  const gi = groups.findIndex(g => g.every((v, i) => v === idx[i]))
  const back = pdb.table[gi * pdb.span + from[0] + 17 * from[1] + 289 * from[2]]
  if (fwd !== back) {
    mismatches++
    if (mismatches < 5) console.log('mismatch', idx, fwd, back, packed)
  }
}
console.log('pdb mismatches', mismatches)
const solved = astar(wide, pdb)
console.log(
  'wide',
  solved.length,
  'expanded',
  solved.expanded,
  'replay',
  replay(wide, solved.moves),
  'moves',
  solved.moves.map(d => NAME[d]).join('')
)

# Advent of Code

## Setup

In order to respect the [Advent of Code creator’s request](https://x.com/ericwastl/status/1465805354214830081) not to publish puzzle inputs, all my input files are encrypted with git-crypt before being committed (using a secret private key). Read _[Cleaning a Repo from Sensitive Info](https://kittygiraudel.com/2022/12/10/cleaning-a-repo-from-sensitive-info/)_.

```sh
brew install git-crypt
git-crypt unlock ./aoc-gitcrypt.key
npm install
```

## Tests

Tests run on every commit and every pull-request. Furthermore, they can be run either globally, per year, or for a specific day:

```sh
npm test
npm test -- 'src/2026/**/test.ts'
npm test -- src/2026/01/test.ts
```

## Tiles

The achievement tiles are generated with a script inspired by [LiquidFun/aoc_tiles](https://github.com/LiquidFun/aoc_tiles), ported to TypeScript for convenience.

```sh
npm run tiles
```

> [!IMPORTANT]  
> A `session.cookie` file at the repo root must contain your Advent of Code session cookie.

## Achievements

<!-- AOC TILES BEGIN -->
<h3 align="center">
  2026 - 17 ⭐
</h3>
<a href="src/2026/01/index.ts">
  <img src="src/tiles/images/2026/01.png" alt="Day 1 2026: Complete" width="161px">
</a>
<a href="src/2026/02/index.ts">
  <img src="src/tiles/images/2026/02.png" alt="Day 2 2026: Complete" width="161px">
</a>
<a href="src/2026/03/index.ts">
  <img src="src/tiles/images/2026/03.png" alt="Day 3 2026: Complete" width="161px">
</a>
<a href="src/2026/04/index.ts">
  <img src="src/tiles/images/2026/04.png" alt="Day 4 2026: Complete" width="161px">
</a>
<a href="src/2026/05/index.ts">
  <img src="src/tiles/images/2026/05.png" alt="Day 5 2026: Complete" width="161px">
</a>
<a href="src/2026/06/index.ts">
  <img src="src/tiles/images/2026/06.png" alt="Day 6 2026: Complete" width="161px">
</a>
<a href="src/2026/07/index.ts">
  <img src="src/tiles/images/2026/07.png" alt="Day 7 2026: Partially complete" width="161px">
</a>
<a href="None">
  <img src="src/tiles/images/2026/08.png" alt="Day 8 2026: Incomplete" width="161px">
</a>
<a href="src/2026/09/index.ts">
  <img src="src/tiles/images/2026/09.png" alt="Day 9 2026: Complete" width="161px">
</a>
<a href="src/2026/10/index.ts">
  <img src="src/tiles/images/2026/10.png" alt="Day 10 2026: Complete" width="161px">
</a>
<h3 align="center">
  2025 - 24 ⭐
</h3>
<a href="src/2025/01/index.ts">
  <img src="src/tiles/images/2025/01.png" alt="Day 1 2025: Complete" width="161px">
</a>
<a href="src/2025/02/index.ts">
  <img src="src/tiles/images/2025/02.png" alt="Day 2 2025: Complete" width="161px">
</a>
<a href="src/2025/03/index.ts">
  <img src="src/tiles/images/2025/03.png" alt="Day 3 2025: Complete" width="161px">
</a>
<a href="src/2025/04/index.ts">
  <img src="src/tiles/images/2025/04.png" alt="Day 4 2025: Complete" width="161px">
</a>
<a href="src/2025/05/index.ts">
  <img src="src/tiles/images/2025/05.png" alt="Day 5 2025: Complete" width="161px">
</a>
<a href="src/2025/06/index.ts">
  <img src="src/tiles/images/2025/06.png" alt="Day 6 2025: Complete" width="161px">
</a>
<a href="src/2025/07/index.ts">
  <img src="src/tiles/images/2025/07.png" alt="Day 7 2025: Complete" width="161px">
</a>
<a href="src/2025/08/index.ts">
  <img src="src/tiles/images/2025/08.png" alt="Day 8 2025: Complete" width="161px">
</a>
<a href="src/2025/09/index.ts">
  <img src="src/tiles/images/2025/09.png" alt="Day 9 2025: Complete" width="161px">
</a>
<a href="src/2025/10/index.ts">
  <img src="src/tiles/images/2025/10.png" alt="Day 10 2025: Complete" width="161px">
</a>
<a href="src/2025/11/index.ts">
  <img src="src/tiles/images/2025/11.png" alt="Day 11 2025: Complete" width="161px">
</a>
<a href="src/2025/12/index.ts">
  <img src="src/tiles/images/2025/12.png" alt="Day 12 2025: Complete" width="161px">
</a>
<h3 align="center">
  2024 - 47 ⭐
</h3>
<a href="src/2024/01/index.ts">
  <img src="src/tiles/images/2024/01.png" alt="Day 1 2024: Complete" width="161px">
</a>
<a href="src/2024/02/index.ts">
  <img src="src/tiles/images/2024/02.png" alt="Day 2 2024: Complete" width="161px">
</a>
<a href="src/2024/03/index.ts">
  <img src="src/tiles/images/2024/03.png" alt="Day 3 2024: Complete" width="161px">
</a>
<a href="src/2024/04/index.ts">
  <img src="src/tiles/images/2024/04.png" alt="Day 4 2024: Complete" width="161px">
</a>
<a href="src/2024/05/index.ts">
  <img src="src/tiles/images/2024/05.png" alt="Day 5 2024: Complete" width="161px">
</a>
<a href="src/2024/06/index.ts">
  <img src="src/tiles/images/2024/06.png" alt="Day 6 2024: Complete" width="161px">
</a>
<a href="src/2024/07/index.ts">
  <img src="src/tiles/images/2024/07.png" alt="Day 7 2024: Complete" width="161px">
</a>
<a href="src/2024/08/index.ts">
  <img src="src/tiles/images/2024/08.png" alt="Day 8 2024: Complete" width="161px">
</a>
<a href="src/2024/09/index.ts">
  <img src="src/tiles/images/2024/09.png" alt="Day 9 2024: Complete" width="161px">
</a>
<a href="src/2024/10/index.ts">
  <img src="src/tiles/images/2024/10.png" alt="Day 10 2024: Complete" width="161px">
</a>
<a href="src/2024/11/index.ts">
  <img src="src/tiles/images/2024/11.png" alt="Day 11 2024: Complete" width="161px">
</a>
<a href="src/2024/12/index.ts">
  <img src="src/tiles/images/2024/12.png" alt="Day 12 2024: Complete" width="161px">
</a>
<a href="src/2024/13/index.ts">
  <img src="src/tiles/images/2024/13.png" alt="Day 13 2024: Complete" width="161px">
</a>
<a href="src/2024/14/index.ts">
  <img src="src/tiles/images/2024/14.png" alt="Day 14 2024: Complete" width="161px">
</a>
<a href="src/2024/15/index.ts">
  <img src="src/tiles/images/2024/15.png" alt="Day 15 2024: Complete" width="161px">
</a>
<a href="src/2024/16/index.ts">
  <img src="src/tiles/images/2024/16.png" alt="Day 16 2024: Complete" width="161px">
</a>
<a href="src/2024/17/index.ts">
  <img src="src/tiles/images/2024/17.png" alt="Day 17 2024: Complete" width="161px">
</a>
<a href="src/2024/18/index.ts">
  <img src="src/tiles/images/2024/18.png" alt="Day 18 2024: Complete" width="161px">
</a>
<a href="src/2024/19/index.ts">
  <img src="src/tiles/images/2024/19.png" alt="Day 19 2024: Complete" width="161px">
</a>
<a href="src/2024/20/index.ts">
  <img src="src/tiles/images/2024/20.png" alt="Day 20 2024: Complete" width="161px">
</a>
<a href="src/2024/21/index.ts">
  <img src="src/tiles/images/2024/21.png" alt="Day 21 2024: Complete" width="161px">
</a>
<a href="src/2024/22/index.ts">
  <img src="src/tiles/images/2024/22.png" alt="Day 22 2024: Complete" width="161px">
</a>
<a href="src/2024/23/index.ts">
  <img src="src/tiles/images/2024/23.png" alt="Day 23 2024: Complete" width="161px">
</a>
<a href="None">
  <img src="src/tiles/images/2024/24.png" alt="Day 24 2024: Incomplete" width="161px">
</a>
<a href="src/2024/25/index.ts">
  <img src="src/tiles/images/2024/25.png" alt="Day 25 2024: Partially complete" width="161px">
</a>
<h3 align="center">
  2023 - 50 ⭐
</h3>
<a href="src/2023/01/index.ts">
  <img src="src/tiles/images/2023/01.png" alt="Day 1 2023: Complete" width="161px">
</a>
<a href="src/2023/02/index.ts">
  <img src="src/tiles/images/2023/02.png" alt="Day 2 2023: Complete" width="161px">
</a>
<a href="src/2023/03/index.ts">
  <img src="src/tiles/images/2023/03.png" alt="Day 3 2023: Complete" width="161px">
</a>
<a href="src/2023/04/index.ts">
  <img src="src/tiles/images/2023/04.png" alt="Day 4 2023: Complete" width="161px">
</a>
<a href="src/2023/05/index.ts">
  <img src="src/tiles/images/2023/05.png" alt="Day 5 2023: Complete" width="161px">
</a>
<a href="src/2023/06/index.ts">
  <img src="src/tiles/images/2023/06.png" alt="Day 6 2023: Complete" width="161px">
</a>
<a href="src/2023/07/index.ts">
  <img src="src/tiles/images/2023/07.png" alt="Day 7 2023: Complete" width="161px">
</a>
<a href="src/2023/08/index.ts">
  <img src="src/tiles/images/2023/08.png" alt="Day 8 2023: Complete" width="161px">
</a>
<a href="src/2023/09/index.ts">
  <img src="src/tiles/images/2023/09.png" alt="Day 9 2023: Complete" width="161px">
</a>
<a href="src/2023/10/index.ts">
  <img src="src/tiles/images/2023/10.png" alt="Day 10 2023: Complete" width="161px">
</a>
<a href="src/2023/11/index.ts">
  <img src="src/tiles/images/2023/11.png" alt="Day 11 2023: Complete" width="161px">
</a>
<a href="src/2023/12/index.ts">
  <img src="src/tiles/images/2023/12.png" alt="Day 12 2023: Complete" width="161px">
</a>
<a href="src/2023/13/index.ts">
  <img src="src/tiles/images/2023/13.png" alt="Day 13 2023: Complete" width="161px">
</a>
<a href="src/2023/14/index.ts">
  <img src="src/tiles/images/2023/14.png" alt="Day 14 2023: Complete" width="161px">
</a>
<a href="src/2023/15/index.ts">
  <img src="src/tiles/images/2023/15.png" alt="Day 15 2023: Complete" width="161px">
</a>
<a href="src/2023/16/index.ts">
  <img src="src/tiles/images/2023/16.png" alt="Day 16 2023: Complete" width="161px">
</a>
<a href="src/2023/17/index.ts">
  <img src="src/tiles/images/2023/17.png" alt="Day 17 2023: Complete" width="161px">
</a>
<a href="src/2023/18/index.ts">
  <img src="src/tiles/images/2023/18.png" alt="Day 18 2023: Complete" width="161px">
</a>
<a href="src/2023/19/index.ts">
  <img src="src/tiles/images/2023/19.png" alt="Day 19 2023: Complete" width="161px">
</a>
<a href="src/2023/20/index.ts">
  <img src="src/tiles/images/2023/20.png" alt="Day 20 2023: Complete" width="161px">
</a>
<a href="src/2023/21/index.ts">
  <img src="src/tiles/images/2023/21.png" alt="Day 21 2023: Complete" width="161px">
</a>
<a href="src/2023/22/index.ts">
  <img src="src/tiles/images/2023/22.png" alt="Day 22 2023: Complete" width="161px">
</a>
<a href="src/2023/23/index.ts">
  <img src="src/tiles/images/2023/23.png" alt="Day 23 2023: Complete" width="161px">
</a>
<a href="src/2023/24/index.ts">
  <img src="src/tiles/images/2023/24.png" alt="Day 24 2023: Complete" width="161px">
</a>
<a href="src/2023/25/index.ts">
  <img src="src/tiles/images/2023/25.png" alt="Day 25 2023: Complete" width="161px">
</a>
<h3 align="center">
  2022 - 46 ⭐
</h3>
<a href="src/2022/01/index.ts">
  <img src="src/tiles/images/2022/01.png" alt="Day 1 2022: Complete" width="161px">
</a>
<a href="src/2022/02/index.ts">
  <img src="src/tiles/images/2022/02.png" alt="Day 2 2022: Complete" width="161px">
</a>
<a href="src/2022/03/index.ts">
  <img src="src/tiles/images/2022/03.png" alt="Day 3 2022: Complete" width="161px">
</a>
<a href="src/2022/04/index.ts">
  <img src="src/tiles/images/2022/04.png" alt="Day 4 2022: Complete" width="161px">
</a>
<a href="src/2022/05/index.ts">
  <img src="src/tiles/images/2022/05.png" alt="Day 5 2022: Complete" width="161px">
</a>
<a href="src/2022/06/index.ts">
  <img src="src/tiles/images/2022/06.png" alt="Day 6 2022: Complete" width="161px">
</a>
<a href="src/2022/07/index.ts">
  <img src="src/tiles/images/2022/07.png" alt="Day 7 2022: Complete" width="161px">
</a>
<a href="src/2022/08/index.ts">
  <img src="src/tiles/images/2022/08.png" alt="Day 8 2022: Complete" width="161px">
</a>
<a href="src/2022/09/index.ts">
  <img src="src/tiles/images/2022/09.png" alt="Day 9 2022: Complete" width="161px">
</a>
<a href="src/2022/10/index.ts">
  <img src="src/tiles/images/2022/10.png" alt="Day 10 2022: Complete" width="161px">
</a>
<a href="src/2022/11/index.ts">
  <img src="src/tiles/images/2022/11.png" alt="Day 11 2022: Complete" width="161px">
</a>
<a href="src/2022/12/index.ts">
  <img src="src/tiles/images/2022/12.png" alt="Day 12 2022: Complete" width="161px">
</a>
<a href="src/2022/13/index.ts">
  <img src="src/tiles/images/2022/13.png" alt="Day 13 2022: Complete" width="161px">
</a>
<a href="src/2022/14/index.ts">
  <img src="src/tiles/images/2022/14.png" alt="Day 14 2022: Complete" width="161px">
</a>
<a href="src/2022/15/index.ts">
  <img src="src/tiles/images/2022/15.png" alt="Day 15 2022: Complete" width="161px">
</a>
<a href="src/2022/16/index.ts">
  <img src="src/tiles/images/2022/16.png" alt="Day 16 2022: Partially complete" width="161px">
</a>
<a href="src/2022/17/index.ts">
  <img src="src/tiles/images/2022/17.png" alt="Day 17 2022: Complete" width="161px">
</a>
<a href="src/2022/18/index.ts">
  <img src="src/tiles/images/2022/18.png" alt="Day 18 2022: Complete" width="161px">
</a>
<a href="src/2022/19/index.ts">
  <img src="src/tiles/images/2022/19.png" alt="Day 19 2022: Incomplete" width="161px">
</a>
<a href="src/2022/20/index.ts">
  <img src="src/tiles/images/2022/20.png" alt="Day 20 2022: Complete" width="161px">
</a>
<a href="src/2022/21/index.ts">
  <img src="src/tiles/images/2022/21.png" alt="Day 21 2022: Complete" width="161px">
</a>
<a href="src/2022/22/index.ts">
  <img src="src/tiles/images/2022/22.png" alt="Day 22 2022: Complete" width="161px">
</a>
<a href="src/2022/23/index.ts">
  <img src="src/tiles/images/2022/23.png" alt="Day 23 2022: Complete" width="161px">
</a>
<a href="src/2022/24/index.ts">
  <img src="src/tiles/images/2022/24.png" alt="Day 24 2022: Complete" width="161px">
</a>
<a href="src/2022/25/index.ts">
  <img src="src/tiles/images/2022/25.png" alt="Day 25 2022: Partially complete" width="161px">
</a>
<h3 align="center">
  2021 - 47 ⭐
</h3>
<a href="src/2021/01/index.ts">
  <img src="src/tiles/images/2021/01.png" alt="Day 1 2021: Complete" width="161px">
</a>
<a href="src/2021/02/index.ts">
  <img src="src/tiles/images/2021/02.png" alt="Day 2 2021: Complete" width="161px">
</a>
<a href="src/2021/03/index.ts">
  <img src="src/tiles/images/2021/03.png" alt="Day 3 2021: Complete" width="161px">
</a>
<a href="src/2021/04/index.ts">
  <img src="src/tiles/images/2021/04.png" alt="Day 4 2021: Complete" width="161px">
</a>
<a href="src/2021/05/index.ts">
  <img src="src/tiles/images/2021/05.png" alt="Day 5 2021: Complete" width="161px">
</a>
<a href="src/2021/06/index.ts">
  <img src="src/tiles/images/2021/06.png" alt="Day 6 2021: Complete" width="161px">
</a>
<a href="src/2021/07/index.ts">
  <img src="src/tiles/images/2021/07.png" alt="Day 7 2021: Complete" width="161px">
</a>
<a href="src/2021/08/index.ts">
  <img src="src/tiles/images/2021/08.png" alt="Day 8 2021: Complete" width="161px">
</a>
<a href="src/2021/09/index.ts">
  <img src="src/tiles/images/2021/09.png" alt="Day 9 2021: Complete" width="161px">
</a>
<a href="src/2021/10/index.ts">
  <img src="src/tiles/images/2021/10.png" alt="Day 10 2021: Complete" width="161px">
</a>
<a href="src/2021/11/index.ts">
  <img src="src/tiles/images/2021/11.png" alt="Day 11 2021: Complete" width="161px">
</a>
<a href="src/2021/12/index.ts">
  <img src="src/tiles/images/2021/12.png" alt="Day 12 2021: Complete" width="161px">
</a>
<a href="src/2021/13/index.ts">
  <img src="src/tiles/images/2021/13.png" alt="Day 13 2021: Complete" width="161px">
</a>
<a href="src/2021/14/index.ts">
  <img src="src/tiles/images/2021/14.png" alt="Day 14 2021: Complete" width="161px">
</a>
<a href="src/2021/15/index.ts">
  <img src="src/tiles/images/2021/15.png" alt="Day 15 2021: Complete" width="161px">
</a>
<a href="src/2021/16/index.ts">
  <img src="src/tiles/images/2021/16.png" alt="Day 16 2021: Complete" width="161px">
</a>
<a href="src/2021/17/index.ts">
  <img src="src/tiles/images/2021/17.png" alt="Day 17 2021: Complete" width="161px">
</a>
<a href="src/2021/18/index.ts">
  <img src="src/tiles/images/2021/18.png" alt="Day 18 2021: Complete" width="161px">
</a>
<a href="src/2021/19/index.ts">
  <img src="src/tiles/images/2021/19.png" alt="Day 19 2021: Incomplete" width="161px">
</a>
<a href="src/2021/20/index.ts">
  <img src="src/tiles/images/2021/20.png" alt="Day 20 2021: Complete" width="161px">
</a>
<a href="src/2021/21/index.ts">
  <img src="src/tiles/images/2021/21.png" alt="Day 21 2021: Complete" width="161px">
</a>
<a href="src/2021/22/index.ts">
  <img src="src/tiles/images/2021/22.png" alt="Day 22 2021: Complete" width="161px">
</a>
<a href="src/2021/23/index.ts">
  <img src="src/tiles/images/2021/23.png" alt="Day 23 2021: Complete" width="161px">
</a>
<a href="src/2021/24/index.ts">
  <img src="src/tiles/images/2021/24.png" alt="Day 24 2021: Complete" width="161px">
</a>
<a href="src/2021/25/index.ts">
  <img src="src/tiles/images/2021/25.png" alt="Day 25 2021: Partially complete" width="161px">
</a>
<h3 align="center">
  2020 - 50 ⭐
</h3>
<a href="src/2020/01/index.ts">
  <img src="src/tiles/images/2020/01.png" alt="Day 1 2020: Complete" width="161px">
</a>
<a href="src/2020/02/index.ts">
  <img src="src/tiles/images/2020/02.png" alt="Day 2 2020: Complete" width="161px">
</a>
<a href="src/2020/03/index.ts">
  <img src="src/tiles/images/2020/03.png" alt="Day 3 2020: Complete" width="161px">
</a>
<a href="src/2020/04/index.ts">
  <img src="src/tiles/images/2020/04.png" alt="Day 4 2020: Complete" width="161px">
</a>
<a href="src/2020/05/index.ts">
  <img src="src/tiles/images/2020/05.png" alt="Day 5 2020: Complete" width="161px">
</a>
<a href="src/2020/06/index.ts">
  <img src="src/tiles/images/2020/06.png" alt="Day 6 2020: Complete" width="161px">
</a>
<a href="src/2020/07/index.ts">
  <img src="src/tiles/images/2020/07.png" alt="Day 7 2020: Complete" width="161px">
</a>
<a href="src/2020/08/index.ts">
  <img src="src/tiles/images/2020/08.png" alt="Day 8 2020: Complete" width="161px">
</a>
<a href="src/2020/09/index.ts">
  <img src="src/tiles/images/2020/09.png" alt="Day 9 2020: Complete" width="161px">
</a>
<a href="src/2020/10/index.ts">
  <img src="src/tiles/images/2020/10.png" alt="Day 10 2020: Complete" width="161px">
</a>
<a href="src/2020/11/index.ts">
  <img src="src/tiles/images/2020/11.png" alt="Day 11 2020: Complete" width="161px">
</a>
<a href="src/2020/12/index.ts">
  <img src="src/tiles/images/2020/12.png" alt="Day 12 2020: Complete" width="161px">
</a>
<a href="src/2020/13/index.ts">
  <img src="src/tiles/images/2020/13.png" alt="Day 13 2020: Complete" width="161px">
</a>
<a href="src/2020/14/index.ts">
  <img src="src/tiles/images/2020/14.png" alt="Day 14 2020: Complete" width="161px">
</a>
<a href="src/2020/15/index.ts">
  <img src="src/tiles/images/2020/15.png" alt="Day 15 2020: Complete" width="161px">
</a>
<a href="src/2020/16/index.ts">
  <img src="src/tiles/images/2020/16.png" alt="Day 16 2020: Complete" width="161px">
</a>
<a href="src/2020/17/index.ts">
  <img src="src/tiles/images/2020/17.png" alt="Day 17 2020: Complete" width="161px">
</a>
<a href="src/2020/18/index.ts">
  <img src="src/tiles/images/2020/18.png" alt="Day 18 2020: Complete" width="161px">
</a>
<a href="src/2020/19/index.ts">
  <img src="src/tiles/images/2020/19.png" alt="Day 19 2020: Complete" width="161px">
</a>
<a href="src/2020/20/index.ts">
  <img src="src/tiles/images/2020/20.png" alt="Day 20 2020: Complete" width="161px">
</a>
<a href="src/2020/21/index.ts">
  <img src="src/tiles/images/2020/21.png" alt="Day 21 2020: Complete" width="161px">
</a>
<a href="src/2020/22/index.ts">
  <img src="src/tiles/images/2020/22.png" alt="Day 22 2020: Complete" width="161px">
</a>
<a href="src/2020/23/index.ts">
  <img src="src/tiles/images/2020/23.png" alt="Day 23 2020: Complete" width="161px">
</a>
<a href="src/2020/24/index.ts">
  <img src="src/tiles/images/2020/24.png" alt="Day 24 2020: Complete" width="161px">
</a>
<a href="src/2020/25/index.ts">
  <img src="src/tiles/images/2020/25.png" alt="Day 25 2020: Complete" width="161px">
</a>
<h3 align="center">
  2019 - 47 ⭐
</h3>
<a href="src/2019/01/index.ts">
  <img src="src/tiles/images/2019/01.png" alt="Day 1 2019: Complete" width="161px">
</a>
<a href="src/2019/02/index.ts">
  <img src="src/tiles/images/2019/02.png" alt="Day 2 2019: Complete" width="161px">
</a>
<a href="src/2019/03/index.ts">
  <img src="src/tiles/images/2019/03.png" alt="Day 3 2019: Complete" width="161px">
</a>
<a href="src/2019/04/index.ts">
  <img src="src/tiles/images/2019/04.png" alt="Day 4 2019: Complete" width="161px">
</a>
<a href="src/2019/05/index.ts">
  <img src="src/tiles/images/2019/05.png" alt="Day 5 2019: Complete" width="161px">
</a>
<a href="src/2019/06/index.ts">
  <img src="src/tiles/images/2019/06.png" alt="Day 6 2019: Complete" width="161px">
</a>
<a href="src/2019/07/index.ts">
  <img src="src/tiles/images/2019/07.png" alt="Day 7 2019: Complete" width="161px">
</a>
<a href="src/2019/08/index.ts">
  <img src="src/tiles/images/2019/08.png" alt="Day 8 2019: Complete" width="161px">
</a>
<a href="src/2019/09/index.ts">
  <img src="src/tiles/images/2019/09.png" alt="Day 9 2019: Complete" width="161px">
</a>
<a href="src/2019/10/index.ts">
  <img src="src/tiles/images/2019/10.png" alt="Day 10 2019: Complete" width="161px">
</a>
<a href="src/2019/11/index.ts">
  <img src="src/tiles/images/2019/11.png" alt="Day 11 2019: Complete" width="161px">
</a>
<a href="src/2019/12/index.ts">
  <img src="src/tiles/images/2019/12.png" alt="Day 12 2019: Complete" width="161px">
</a>
<a href="src/2019/13/index.ts">
  <img src="src/tiles/images/2019/13.png" alt="Day 13 2019: Complete" width="161px">
</a>
<a href="src/2019/14/index.ts">
  <img src="src/tiles/images/2019/14.png" alt="Day 14 2019: Complete" width="161px">
</a>
<a href="src/2019/15/index.ts">
  <img src="src/tiles/images/2019/15.png" alt="Day 15 2019: Complete" width="161px">
</a>
<a href="src/2019/16/index.ts">
  <img src="src/tiles/images/2019/16.png" alt="Day 16 2019: Complete" width="161px">
</a>
<a href="src/2019/17/index.ts">
  <img src="src/tiles/images/2019/17.png" alt="Day 17 2019: Complete" width="161px">
</a>
<a href="src/2019/18/index.ts">
  <img src="src/tiles/images/2019/18.png" alt="Day 18 2019: Complete" width="161px">
</a>
<a href="src/2019/19/index.ts">
  <img src="src/tiles/images/2019/19.png" alt="Day 19 2019: Complete" width="161px">
</a>
<a href="src/2019/20/index.ts">
  <img src="src/tiles/images/2019/20.png" alt="Day 20 2019: Complete" width="161px">
</a>
<a href="src/2019/21/index.ts">
  <img src="src/tiles/images/2019/21.png" alt="Day 21 2019: Partially complete" width="161px">
</a>
<a href="src/2019/22/index.ts">
  <img src="src/tiles/images/2019/22.png" alt="Day 22 2019: Partially complete" width="161px">
</a>
<a href="src/2019/23/index.ts">
  <img src="src/tiles/images/2019/23.png" alt="Day 23 2019: Complete" width="161px">
</a>
<a href="src/2019/24/index.ts">
  <img src="src/tiles/images/2019/24.png" alt="Day 24 2019: Complete" width="161px">
</a>
<a href="src/2019/25/index.ts">
  <img src="src/tiles/images/2019/25.png" alt="Day 25 2019: Partially complete" width="161px">
</a>
<h3 align="center">
  2018 - 50 ⭐
</h3>
<a href="src/2018/01/index.ts">
  <img src="src/tiles/images/2018/01.png" alt="Day 1 2018: Complete" width="161px">
</a>
<a href="src/2018/02/index.ts">
  <img src="src/tiles/images/2018/02.png" alt="Day 2 2018: Complete" width="161px">
</a>
<a href="src/2018/03/index.ts">
  <img src="src/tiles/images/2018/03.png" alt="Day 3 2018: Complete" width="161px">
</a>
<a href="src/2018/04/index.ts">
  <img src="src/tiles/images/2018/04.png" alt="Day 4 2018: Complete" width="161px">
</a>
<a href="src/2018/05/index.ts">
  <img src="src/tiles/images/2018/05.png" alt="Day 5 2018: Complete" width="161px">
</a>
<a href="src/2018/06/index.ts">
  <img src="src/tiles/images/2018/06.png" alt="Day 6 2018: Complete" width="161px">
</a>
<a href="src/2018/07/index.ts">
  <img src="src/tiles/images/2018/07.png" alt="Day 7 2018: Complete" width="161px">
</a>
<a href="src/2018/08/index.ts">
  <img src="src/tiles/images/2018/08.png" alt="Day 8 2018: Complete" width="161px">
</a>
<a href="src/2018/09/index.ts">
  <img src="src/tiles/images/2018/09.png" alt="Day 9 2018: Complete" width="161px">
</a>
<a href="src/2018/10/index.ts">
  <img src="src/tiles/images/2018/10.png" alt="Day 10 2018: Complete" width="161px">
</a>
<a href="src/2018/11/index.ts">
  <img src="src/tiles/images/2018/11.png" alt="Day 11 2018: Complete" width="161px">
</a>
<a href="src/2018/12/index.ts">
  <img src="src/tiles/images/2018/12.png" alt="Day 12 2018: Complete" width="161px">
</a>
<a href="src/2018/13/index.ts">
  <img src="src/tiles/images/2018/13.png" alt="Day 13 2018: Complete" width="161px">
</a>
<a href="src/2018/14/index.ts">
  <img src="src/tiles/images/2018/14.png" alt="Day 14 2018: Complete" width="161px">
</a>
<a href="src/2018/15/index.ts">
  <img src="src/tiles/images/2018/15.png" alt="Day 15 2018: Complete" width="161px">
</a>
<a href="src/2018/16/index.ts">
  <img src="src/tiles/images/2018/16.png" alt="Day 16 2018: Complete" width="161px">
</a>
<a href="src/2018/17/index.ts">
  <img src="src/tiles/images/2018/17.png" alt="Day 17 2018: Complete" width="161px">
</a>
<a href="src/2018/18/index.ts">
  <img src="src/tiles/images/2018/18.png" alt="Day 18 2018: Complete" width="161px">
</a>
<a href="src/2018/19/index.ts">
  <img src="src/tiles/images/2018/19.png" alt="Day 19 2018: Complete" width="161px">
</a>
<a href="src/2018/20/index.ts">
  <img src="src/tiles/images/2018/20.png" alt="Day 20 2018: Complete" width="161px">
</a>
<a href="src/2018/21/index.ts">
  <img src="src/tiles/images/2018/21.png" alt="Day 21 2018: Complete" width="161px">
</a>
<a href="src/2018/22/index.ts">
  <img src="src/tiles/images/2018/22.png" alt="Day 22 2018: Complete" width="161px">
</a>
<a href="src/2018/23/index.ts">
  <img src="src/tiles/images/2018/23.png" alt="Day 23 2018: Complete" width="161px">
</a>
<a href="src/2018/24/index.ts">
  <img src="src/tiles/images/2018/24.png" alt="Day 24 2018: Complete" width="161px">
</a>
<a href="src/2018/25/index.ts">
  <img src="src/tiles/images/2018/25.png" alt="Day 25 2018: Complete" width="161px">
</a>
<h3 align="center">
  2017 - 50 ⭐
</h3>
<a href="src/2017/01/index.ts">
  <img src="src/tiles/images/2017/01.png" alt="Day 1 2017: Complete" width="161px">
</a>
<a href="src/2017/02/index.ts">
  <img src="src/tiles/images/2017/02.png" alt="Day 2 2017: Complete" width="161px">
</a>
<a href="src/2017/03/index.ts">
  <img src="src/tiles/images/2017/03.png" alt="Day 3 2017: Complete" width="161px">
</a>
<a href="src/2017/04/index.ts">
  <img src="src/tiles/images/2017/04.png" alt="Day 4 2017: Complete" width="161px">
</a>
<a href="src/2017/05/index.ts">
  <img src="src/tiles/images/2017/05.png" alt="Day 5 2017: Complete" width="161px">
</a>
<a href="src/2017/06/index.ts">
  <img src="src/tiles/images/2017/06.png" alt="Day 6 2017: Complete" width="161px">
</a>
<a href="src/2017/07/index.ts">
  <img src="src/tiles/images/2017/07.png" alt="Day 7 2017: Complete" width="161px">
</a>
<a href="src/2017/08/index.ts">
  <img src="src/tiles/images/2017/08.png" alt="Day 8 2017: Complete" width="161px">
</a>
<a href="src/2017/09/index.ts">
  <img src="src/tiles/images/2017/09.png" alt="Day 9 2017: Complete" width="161px">
</a>
<a href="src/2017/10/index.ts">
  <img src="src/tiles/images/2017/10.png" alt="Day 10 2017: Complete" width="161px">
</a>
<a href="src/2017/11/index.ts">
  <img src="src/tiles/images/2017/11.png" alt="Day 11 2017: Complete" width="161px">
</a>
<a href="src/2017/12/index.ts">
  <img src="src/tiles/images/2017/12.png" alt="Day 12 2017: Complete" width="161px">
</a>
<a href="src/2017/13/index.ts">
  <img src="src/tiles/images/2017/13.png" alt="Day 13 2017: Complete" width="161px">
</a>
<a href="src/2017/14/index.ts">
  <img src="src/tiles/images/2017/14.png" alt="Day 14 2017: Complete" width="161px">
</a>
<a href="src/2017/15/index.ts">
  <img src="src/tiles/images/2017/15.png" alt="Day 15 2017: Complete" width="161px">
</a>
<a href="src/2017/16/index.ts">
  <img src="src/tiles/images/2017/16.png" alt="Day 16 2017: Complete" width="161px">
</a>
<a href="src/2017/17/index.ts">
  <img src="src/tiles/images/2017/17.png" alt="Day 17 2017: Complete" width="161px">
</a>
<a href="src/2017/18/index.ts">
  <img src="src/tiles/images/2017/18.png" alt="Day 18 2017: Complete" width="161px">
</a>
<a href="src/2017/19/index.ts">
  <img src="src/tiles/images/2017/19.png" alt="Day 19 2017: Complete" width="161px">
</a>
<a href="src/2017/20/index.ts">
  <img src="src/tiles/images/2017/20.png" alt="Day 20 2017: Complete" width="161px">
</a>
<a href="src/2017/21/index.ts">
  <img src="src/tiles/images/2017/21.png" alt="Day 21 2017: Complete" width="161px">
</a>
<a href="src/2017/22/index.ts">
  <img src="src/tiles/images/2017/22.png" alt="Day 22 2017: Complete" width="161px">
</a>
<a href="src/2017/23/index.ts">
  <img src="src/tiles/images/2017/23.png" alt="Day 23 2017: Complete" width="161px">
</a>
<a href="src/2017/24/index.ts">
  <img src="src/tiles/images/2017/24.png" alt="Day 24 2017: Complete" width="161px">
</a>
<a href="src/2017/25/index.ts">
  <img src="src/tiles/images/2017/25.png" alt="Day 25 2017: Complete" width="161px">
</a>
<h3 align="center">
  2016 - 50 ⭐
</h3>
<a href="src/2016/01/index.ts">
  <img src="src/tiles/images/2016/01.png" alt="Day 1 2016: Complete" width="161px">
</a>
<a href="src/2016/02/index.ts">
  <img src="src/tiles/images/2016/02.png" alt="Day 2 2016: Complete" width="161px">
</a>
<a href="src/2016/03/index.ts">
  <img src="src/tiles/images/2016/03.png" alt="Day 3 2016: Complete" width="161px">
</a>
<a href="src/2016/04/index.ts">
  <img src="src/tiles/images/2016/04.png" alt="Day 4 2016: Complete" width="161px">
</a>
<a href="src/2016/05/index.ts">
  <img src="src/tiles/images/2016/05.png" alt="Day 5 2016: Complete" width="161px">
</a>
<a href="src/2016/06/index.ts">
  <img src="src/tiles/images/2016/06.png" alt="Day 6 2016: Complete" width="161px">
</a>
<a href="src/2016/07/index.ts">
  <img src="src/tiles/images/2016/07.png" alt="Day 7 2016: Complete" width="161px">
</a>
<a href="src/2016/08/index.ts">
  <img src="src/tiles/images/2016/08.png" alt="Day 8 2016: Complete" width="161px">
</a>
<a href="src/2016/09/index.ts">
  <img src="src/tiles/images/2016/09.png" alt="Day 9 2016: Complete" width="161px">
</a>
<a href="src/2016/10/index.ts">
  <img src="src/tiles/images/2016/10.png" alt="Day 10 2016: Complete" width="161px">
</a>
<a href="src/2016/11/index.ts">
  <img src="src/tiles/images/2016/11.png" alt="Day 11 2016: Complete" width="161px">
</a>
<a href="src/2016/12/index.ts">
  <img src="src/tiles/images/2016/12.png" alt="Day 12 2016: Complete" width="161px">
</a>
<a href="src/2016/13/index.ts">
  <img src="src/tiles/images/2016/13.png" alt="Day 13 2016: Complete" width="161px">
</a>
<a href="src/2016/14/index.ts">
  <img src="src/tiles/images/2016/14.png" alt="Day 14 2016: Complete" width="161px">
</a>
<a href="src/2016/15/index.ts">
  <img src="src/tiles/images/2016/15.png" alt="Day 15 2016: Complete" width="161px">
</a>
<a href="src/2016/16/index.ts">
  <img src="src/tiles/images/2016/16.png" alt="Day 16 2016: Complete" width="161px">
</a>
<a href="src/2016/17/index.ts">
  <img src="src/tiles/images/2016/17.png" alt="Day 17 2016: Complete" width="161px">
</a>
<a href="src/2016/18/index.ts">
  <img src="src/tiles/images/2016/18.png" alt="Day 18 2016: Complete" width="161px">
</a>
<a href="src/2016/19/index.ts">
  <img src="src/tiles/images/2016/19.png" alt="Day 19 2016: Complete" width="161px">
</a>
<a href="src/2016/20/index.ts">
  <img src="src/tiles/images/2016/20.png" alt="Day 20 2016: Complete" width="161px">
</a>
<a href="src/2016/21/index.ts">
  <img src="src/tiles/images/2016/21.png" alt="Day 21 2016: Complete" width="161px">
</a>
<a href="src/2016/22/index.ts">
  <img src="src/tiles/images/2016/22.png" alt="Day 22 2016: Complete" width="161px">
</a>
<a href="src/2016/23/index.ts">
  <img src="src/tiles/images/2016/23.png" alt="Day 23 2016: Complete" width="161px">
</a>
<a href="src/2016/24/index.ts">
  <img src="src/tiles/images/2016/24.png" alt="Day 24 2016: Complete" width="161px">
</a>
<a href="src/2016/25/index.ts">
  <img src="src/tiles/images/2016/25.png" alt="Day 25 2016: Complete" width="161px">
</a>
<h3 align="center">
  2015 - 50 ⭐
</h3>
<a href="src/2015/01/index.ts">
  <img src="src/tiles/images/2015/01.png" alt="Day 1 2015: Complete" width="161px">
</a>
<a href="src/2015/02/index.ts">
  <img src="src/tiles/images/2015/02.png" alt="Day 2 2015: Complete" width="161px">
</a>
<a href="src/2015/03/index.ts">
  <img src="src/tiles/images/2015/03.png" alt="Day 3 2015: Complete" width="161px">
</a>
<a href="src/2015/04/index.ts">
  <img src="src/tiles/images/2015/04.png" alt="Day 4 2015: Complete" width="161px">
</a>
<a href="src/2015/05/index.ts">
  <img src="src/tiles/images/2015/05.png" alt="Day 5 2015: Complete" width="161px">
</a>
<a href="src/2015/06/index.ts">
  <img src="src/tiles/images/2015/06.png" alt="Day 6 2015: Complete" width="161px">
</a>
<a href="src/2015/07/index.ts">
  <img src="src/tiles/images/2015/07.png" alt="Day 7 2015: Complete" width="161px">
</a>
<a href="src/2015/08/index.ts">
  <img src="src/tiles/images/2015/08.png" alt="Day 8 2015: Complete" width="161px">
</a>
<a href="src/2015/09/index.ts">
  <img src="src/tiles/images/2015/09.png" alt="Day 9 2015: Complete" width="161px">
</a>
<a href="src/2015/10/index.ts">
  <img src="src/tiles/images/2015/10.png" alt="Day 10 2015: Complete" width="161px">
</a>
<a href="src/2015/11/index.ts">
  <img src="src/tiles/images/2015/11.png" alt="Day 11 2015: Complete" width="161px">
</a>
<a href="src/2015/12/index.ts">
  <img src="src/tiles/images/2015/12.png" alt="Day 12 2015: Complete" width="161px">
</a>
<a href="src/2015/13/index.ts">
  <img src="src/tiles/images/2015/13.png" alt="Day 13 2015: Complete" width="161px">
</a>
<a href="src/2015/14/index.ts">
  <img src="src/tiles/images/2015/14.png" alt="Day 14 2015: Complete" width="161px">
</a>
<a href="src/2015/15/index.ts">
  <img src="src/tiles/images/2015/15.png" alt="Day 15 2015: Complete" width="161px">
</a>
<a href="src/2015/16/index.ts">
  <img src="src/tiles/images/2015/16.png" alt="Day 16 2015: Complete" width="161px">
</a>
<a href="src/2015/17/index.ts">
  <img src="src/tiles/images/2015/17.png" alt="Day 17 2015: Complete" width="161px">
</a>
<a href="src/2015/18/index.ts">
  <img src="src/tiles/images/2015/18.png" alt="Day 18 2015: Complete" width="161px">
</a>
<a href="src/2015/19/index.ts">
  <img src="src/tiles/images/2015/19.png" alt="Day 19 2015: Complete" width="161px">
</a>
<a href="src/2015/20/index.ts">
  <img src="src/tiles/images/2015/20.png" alt="Day 20 2015: Complete" width="161px">
</a>
<a href="src/2015/21/index.ts">
  <img src="src/tiles/images/2015/21.png" alt="Day 21 2015: Complete" width="161px">
</a>
<a href="src/2015/22/index.ts">
  <img src="src/tiles/images/2015/22.png" alt="Day 22 2015: Complete" width="161px">
</a>
<a href="src/2015/23/index.ts">
  <img src="src/tiles/images/2015/23.png" alt="Day 23 2015: Complete" width="161px">
</a>
<a href="src/2015/24/index.ts">
  <img src="src/tiles/images/2015/24.png" alt="Day 24 2015: Complete" width="161px">
</a>
<a href="src/2015/25/index.ts">
  <img src="src/tiles/images/2015/25.png" alt="Day 25 2015: Complete" width="161px">
</a>
<!-- AOC TILES END -->

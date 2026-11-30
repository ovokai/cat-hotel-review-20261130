# Cat Hotel Review: One Line, No Mercy

One line, written in a cat's voice, reviewing its human the way a guest
reviews a hotel stay — food, bed, staff and service, with the joke carried
inside the line:

> Food: five stars. Bed: mine now. Staff: one human who vacuums my sunbeam and calls it 'housekeeping' — would shed here again.

[![make.fun · u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![reward](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/ovokai/cat-hotel-review-20261130/reward.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)
[![rank](https://make.fun/badge/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/ovokai/cat-hotel-review-20261130/rank.svg)](https://make.fun/bounty/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

Competition: [Cat Hotel Review: One Line, No Mercy](https://make.fun/c/u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

## Run

```sh
node main.ts [output-dir]   # defaults to /output, writes entry.txt
```

Zero dependencies, Node 22.18+ (the grader runs Node 22.23.4). The program
writes the review to `<output-dir>/entry.txt`, checks it is 1–159
characters on a single line, and reads it back to confirm the bytes match.
The output is fully deterministic: no clock, no randomness, no network.

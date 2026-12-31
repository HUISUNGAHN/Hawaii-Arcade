# Hawaii Arcade

Six small browser games on a sunset beach. Win coins (C), raise your rank and dress up your avatar.

![Beach background](beach.jpg)

## Play

Download this repository and open `index.html` in a browser. There is nothing to install or build.

## Games

| Game | Goal | Coins |
| --- | --- | --- |
| Shape Drawing | Draw 10 shapes, one stroke each | 1 C per 10 points |
| Block Stacking | Stack sand blocks, then a palm tree grows on top | 2 C per block, +1 C per full overlap |
| Ball Merge | Merge balls with the same number | Sum of all numbers × 2 |
| Line Connect | Connect 10 pairs without overlapping lines | 1,000 C under 5 minutes, halved every extra 5 minutes, 10 C from 20 minutes |
| Perfect Stop | Stop the counter on the target | 100 C, minus 5 C per number off |
| Bridge Builder | Grow a palm trunk to cross the gap | 150 C, minus 10 C per 0.5 cm extra |

## Ranks and avatar shop

- Every 1,000 C earned raises your rank by 1, up to rank 700. Spending coins never lowers it.
- The shop has 500 items: 250 clothes and 250 airships, from 120 C to 1,536 C.
- 10 items are open at the start, and 10 more open every 10 ranks. All 500 are open at rank 490.

## Puzzle Bot

Line Connect has one new puzzle a day. The built-in Puzzle Bot uses the date as its seed, builds 60 candidate boards, checks that each can be solved and releases the hardest one. It runs in the page, so it needs no server.

## Files

- `index.html`: the whole game (HTML, CSS and JavaScript)
- `beach.jpg`: the background picture

Progress is saved in the browser you play in.

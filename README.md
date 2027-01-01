# Hawaii Arcade

Six small browser games on a sunset beach. Win coins (C) to raise your rank, and spend points (P) to dress up your avatar.

![Beach background](beach.jpg)

## Play

Download this repository and open `index.html` in a browser. There is nothing to install or build.

## Games

| Game | Goal | Coins |
| --- | --- | --- |
| Shape Drawing | Draw 10 shapes, one stroke each | 1 C for every 10 of your score |
| Block Stacking | Stack sand blocks, then a palm tree grows on top | 2 C per block, +1 C per full overlap |
| Ball Merge | Merge balls with the same number | Sum of all numbers × 2 |
| Line Connect | Connect 10 pairs without overlapping lines | 1,000 C under 5 minutes, halved every extra 5 minutes, 10 C from 20 minutes |
| Perfect Stop | Stop the counter on the target | 100 C, minus 5 C per number off |
| Bridge Builder | Grow a palm trunk to cross the gap | 150 C, minus 10 C per 0.5 cm extra |

## Ranks and avatar shop

- You start at rank 1. Every 1,000 C raises your rank by 1, and there is no top rank.
- Every 1 C you win also gives you 1 point (P). Points pay for avatar items. Coins are never spent.
- 10 items (5 clothes and 5 airships) are open at the start, and 10 more open every 10 ranks.
- Every item costs more than 100 P.
- Ranks 300 or more above yours stay hidden.

### Rank Bot

The built-in Rank Bot makes the items for each rank without end: names, colours, patterns and prices. The same rank always gets the same items, so nothing has to be stored on a server.

## Puzzle Bot

Line Connect has one new puzzle a day. The built-in Puzzle Bot uses the date as its seed, builds 60 candidate boards, checks that each can be solved and releases the hardest one. It runs in the page, so it needs no server.

## Files

- `index.html`: the whole game (HTML, CSS and JavaScript)
- `beach.jpg`: the background picture

Progress is saved in the browser you play in.

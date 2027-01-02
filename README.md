# Hawaii Arcade

Thirty-five small browser games on a sunset beach. Win coins (C) to dress up your avatar, and collect points (P) to raise your rank.

![Beach background](beach.jpg)

## Play

Download this repository and open `index.html` in a browser. There is nothing to install or build.

## Games

### Action

| Game | Goal | Coins |
| --- | --- | --- |
| Perfect Stop | Stop the counter on the target | 100 C, minus 5 C per number off |
| Obstacle Race | Jump bushes, then dodge birds after 400 steps | Steps × 5 |
| Surprise Attack | Catch the mole that pops up once in every 30 seconds | Moles × 3 |
| Bell Ringing | Ring the bell for 3 minutes | Rings × 10 |
| Kart Race | Race 5 rivals for 3 laps on a new track every time | 100, 70 or 50 C for 1st, 2nd or 3rd |
| Javelin Throw | Throw farther than your rival, best of 3 | 300 C for a win |
| Target Shooting | 5 rounds of 5 shots | Your score, up to 250 C |

### Build and draw

| Game | Goal | Coins |
| --- | --- | --- |
| Shape Drawing | Draw 10 shapes, one stroke each | 1 C for every 10 of your score |
| Block Stacking | Stack sand blocks, then a palm tree grows on top | 2 C per block, +1 C per full overlap |
| Bridge Builder | Grow a palm trunk to cross the gap | 150 C, minus 10 C per 0.5 cm extra |
| Candy Making | Draw a spiral lollipop with no straight or touching lines | Full circles × 10 |
| Wall Building | Lay rows of 5 or 6 bricks, less than 1.5 cm off the brick below | Bricks before the fall × 3 |
| Chick Farm | Grow chicks into hens, eggs and more chicks | 1 C per hen, chick and egg |
| Block Fit | Fill whole rows with four-square shapes | 10 C per row |
| Treasure Guard | Draw rope walls to keep bees out for 15 seconds | 500 C |
| House Building | Build a log house in 3 minutes that survives 10 earthquakes | 100 C per quake |
| Battle Cart | Build a cart and beat the wooden horse | 100 C per round |

### Hunt and battle

| Game | Goal | Coins |
| --- | --- | --- |
| Fox Hunt | Chase 3 foxes across islands joined by ropes | 100 C within 100 moves, then 50 C |
| Snowball Fight | Clear the rabbits on snowy Mauna Kea | 100 C within 3 minutes, then 50 C |
| Bird Hunt | Cross ropes to a nest while a monkey cuts them | 100 C for a win |
| Animal Battle | Pick 3 animals and battle by level | 100 C for 3 wins, 50 C for 2 |
| Tank Battle | Roll out water cannon buggies in 5 battles | 100 C for 5 wins, 70 C for a win with a loss |
| Army Defense | Build water towers to guard the sandcastle | 1 C per crab |
| Charge! | Upgrade a beach cart and splash the crab army | 3 C per crab, minus what you spend |
| Air Battle | Fly your own airship | 1 C per plane |
| Big Snake | Eat smaller snakes and fruit | Body length × 5 |
| Club Duel | Swing at the spot your rival leaves open | 100 C for a win |
| Beach Infantry | Move in and hit the crab captain 5 times | 100 C for a win |
| Naval Battle | Sink the pirates with 5 cannons or a charge | 100 C for a win |
| Hall of Arrows | Shoot tikis with 50 kinds of arrows | 10 C per tiki, +1,000 C for a one-arrow win |

### Luck and wits

| Game | Goal | Coins |
| --- | --- | --- |
| Ball Merge | Merge balls with the same number | Sum of all numbers × 2 |
| Line Connect | Connect 10 pairs, a new puzzle every time | 1,000 C under 5 minutes, halved every extra 5 minutes, 10 C from 20 minutes |
| Coin Toss | Call heads or tails | Half the bet for a right call, 0 C for a miss |
| Dice Roll | Guess the number | 100 C exact, 50 C one away |
| Endless Quiz | 5 new questions every time, in 7 subjects | 700, 500, 300 or 50 C per answer |

## Ranks and avatar shop

- You start at rank 1. Every 1,000 points (P) raise your rank by 1, and there is no top rank.
- Every 1 C you win also gives you 1 P. Coins pay for avatar items. Points are never spent.
- 10 items (5 clothes and 5 airships) are open at the start, and 10 more open every 10 ranks.
- Every item costs more than 100 C.
- Ranks 300 or more above yours stay hidden.

### Rank Bot

The built-in Rank Bot makes the items for each rank without end: names, colours, patterns and prices. The same rank always gets the same items, so nothing has to be stored on a server.

## The bots

Everything that needs thinking is done by small bots built into the game. They run in the page, so there is no server and no outside AI service.

- **Puzzle Bot** makes a new Line Connect board for every game. It builds 60 candidates, checks that each can be solved and keeps the hardest one.
- **Quiz Bot** writes 5 new questions each time in history, math, literature, science, philosophy, religion and engineering. It mixes a fact bank with questions it builds from facts, numbers and logic, and it remembers recent questions so they do not come back.
- **Judge Bot** marks quiz answers. It accepts other names, small typos, extra words and numbers written as words.
- **Rank Bot** makes avatar items for every rank without end.
- **Repair Bot** corrects errors by itself while you play. It skips broken frames, saves your score and restarts a game that fails or freezes, mends damaged progress from a backup and fetches files that did not load. Its button on the home screen test-plays every game.
- **Fox Bot**, **Racer Bots** and **Horse Bot** play against you in Fox Hunt, Kart Race and Battle Cart.

## Files

- `index.html`: the page and its styles
- `js/repair.js`: Repair Bot
- `js/core.js`: coins, ranks, drawing and the game shell
- `js/games-1.js`, `js/games-2.js`, `js/games-3.js`, `js/games-4.js`, `js/games-5.js`, `js/quiz.js`: the games
- `js/app.js`: home screen, avatar shop and saving
- `beach.jpg`: the background picture

Progress is saved in the browser you play in.

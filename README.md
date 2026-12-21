# clockmakers-last-hour

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/ChelLenk/clockmakers-last-hour/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/ChelLenk/clockmakers-last-hour/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

**The Clockmaker's Last Hour** — a one-room escape game in a single frame.
You are locked in Elias Vane's lamplit workshop at 23:00, rain on the
window, a cat asleep on the rug, and a door with three moth dials and an
iron keyhole. Everything you need is in the room, and the room's parts
answer each other.

The chain: the **painting** hides its clue in plain sight — three moths
wear MOON, STAR, KEY on their wings. That reading opens **lock 1**, the
desk drawer's symbol dial, for a winding crank and a torn note ("Wind me
past midnight; I will tell the safe."). The cat guards a brass key under
the rug; the key opens the grandfather clock's case, the crank winds it
past midnight, and its hands settle at **8:15** — not the time, a message.
Behind the painting sits **lock 2**, a safe with a keypad: 0815. Inside,
an iron door key and a moth lens. Through the lens the painting's moths
confess their flight order — amber, violet, teal, the same order the
bookshelf spines have been wearing all along — and **lock 3**, the door's
moth dials, wants that order before the iron key will turn.

Around the chain: an **inventory** of what you have found (click an item,
then where it belongs), a **journal** that records every clue in the order
the room told you, an objective line and three lock pips, a timer and move
counter, and a **hint that only unlocks once the room has stalled** (40
quiet seconds or three wrong tries). Dials click with weight, the keypad
beeps, the clock chimes, rain hisses against the glass, moths orbit the
oil lamp, the pendulum swings, the fireplace flickers and the cat breathes
— all synthesised sound and code-drawn art, no assets, no network, fully
offline from static files.

## Run it

Serve `game/` with any static server, or from the repository root:

```sh
node serve.ts        # then open http://localhost:8080
```

Play with mouse and keyboard: click hotspots, `J` journal, `H` hint,
`Esc` closes a close-up, digits type on the keypad, `R` restarts after
escaping. Screenshot poses live at `?shot=cover|keypad|dial|escape`.

## Layout

- `game/` — the playable game (`index.html` + ES modules in `game/src/`:
  `config` answers and clues, `state`, `layout` hotspots, `puzzles` the
  three locks, `art-room` / `art-props` the painting of the room, `hud`
  inventory and overlays, `input`, `audio`, `shots`, `main`)
- `screenshots/` — four real headless-Chromium renders of the game's own
  `?shot=` scenes
- `main.ts` — hands `game/` and `screenshots/` to `/output` and writes
  `dossier.json` with the vendored `vendor/makefun-game.ts`

MIT licensed. Original idea, art, sounds and names.

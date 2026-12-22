# clockmakers-last-hour

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/ChelLenk/clockmakers-last-hour/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/ChelLenk/clockmakers-last-hour/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

**The Clockmaker's Last Hour** — a three-room escape game: **3 rooms, 5
chained locks, 12 puzzles, 31 hotspots, 7 collectible moths, 5 lost journal
pages, 12 achievements and 4 endings.** You are locked in Elias Vane's
house at 23:00 — his lamplit workshop, a rain-on-glass conservatory, and a
vault annex behind a glass key — and every room's parts answer the others.

The chain: the **painting** hides its clue in plain sight — three moths
wear MOON, STAR, KEY on their wings. That reading opens **lock 1**, the
desk drawer's symbol dial, for a winding crank and a torn note ("Wind me
past midnight; I will tell the safe."). The cat guards a brass key under
the rug; the key opens the grandfather clock's case, the crank winds it
past midnight, and its hands settle at **8:15** — not the time, a message.
Behind the painting sits **lock 2**, a safe with a keypad: 0815. Inside,
an iron door key and a moth lens; through the lens the painting's moths
confess their flight order — amber, violet, teal, the same order the
bookshelf spines have been wearing all along.

In the **conservatory** (room tabs, top left), **lock 3** is the
moonflower latch: water the fern, then the orchid, then the moonflower —
the potting-bench journal page teaches the order, and never the cactus,
she bites. The bloom opens on a **glass key**, which turns the **vault
annex** door. There **lock 4**, the gear-lock, wants its three brass gears
clicked to II · I · III quarter-turns (the engraved plate and the vault
journal page agree) for Elias's star chart. Back in the workshop, **lock
5**, the door's moth dials, wants amber · violet · teal before the iron
key will turn.

Around the chain: **7 collectible moths** hiding in plain sight across the
three rooms, **5 journal pages** that write themselves into your journal,
**12 achievements** (panel on `A`), and **4 endings** — Dawn, Mothkeeper,
Vault Heir, Golden Hour — chosen at the door by the moths you kept and
whether you opened the vault. An **inventory** of what you have found
(click an item, then where it belongs), a **journal** that records every
clue in the order the house told you, an objective line and five lock pips,
moth/page/achievement counters, a timer and move counter, and a **hint
that only unlocks once the house has stalled** (40 quiet seconds or three
wrong tries). Dials click with weight, the keypad beeps, the clock chimes,
rain hisses against two kinds of glass, moths orbit the oil lamp and the
conservatory lanterns, the fountain runs, the pendulum swings, the
fireplace flickers and the cat breathes — all synthesised sound and
code-drawn art, no assets, no network, fully offline from static files.

The twelve puzzles: painting clue, symbol dial, cat-and-rug key, clock
case + winding, keypad safe, lens reading, watering order, gear-lock,
moth-dial door, moth hunt (7), journal-page hunt (5), and the ending
choice itself — leave early, or finish the house first.

## Run it

Serve `game/` with any static server, or from the repository root:

```sh
node serve.ts        # then open http://localhost:8080
```

Play with mouse and keyboard: click hotspots, room tabs (or `1`/`2`/`3`)
move between workshop, conservatory and vault annex, `J` journal, `A`
achievements, `H` hint, `Esc` closes a close-up, digits type on the
keypad, `R` restarts after escaping. Screenshot poses live at
`?shot=cover|conservatory|vault|escape` (plus `keypad|dial|achievements`).

## Layout

- `game/` — the playable game (`index.html` + ES modules in `game/src/`:
  `config` answers, clues, moths, pages, achievements and endings,
  `state`, `layout` hotspots for all three rooms, `puzzles` the five locks,
  `art-room` / `art-props` the workshop, `art-rooms` conservatory + vault +
  collectibles, `hud` tabs, inventory and overlays, `input`, `audio`,
  `shots`, `main`)
- `screenshots/` — four real headless-Chromium renders of the game's own
  `?shot=` scenes (workshop, conservatory, vault, escape)
- `main.ts` — hands `game/` and `screenshots/` to `/output` and writes
  `dossier.json` with the vendored `vendor/makefun-game.ts`

MIT licensed. Original idea, art, sounds and names.

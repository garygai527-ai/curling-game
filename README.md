[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/garygai527-ai/curling-game/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/garygai527-ai/curling-game/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

# Granite & Glide — Curling

An original, complete curling game that plays offline in a desktop browser from static files.
No network requests, no dependencies: open `game/index.html` (or `index.html`) in Chrome and play.

Built for the make.fun bounty **"Make the best curling game"**
(https://make.fun/bounty/best-curling-game-20261228-2125).

## How to play

You are **Red**; the AI skip is **Yellow**. A match is **4 ends**, **4 stones per team per end**.

- **Aim** — move the mouse (or ← / →). A dotted preview simulates the exact shot physics,
  including curl, and a dashed ghost stone shows where it would stop.
- **Power** — slider, mouse wheel, or ↑ / ↓.
- **Curl (spin)** — slider or Q / E. Spin bends the stone sideways, more strongly as it slows,
  just like real curling: aim wide and let it curl back.
- **Throw** — Space, click, or the Throw button.
- **Sweep** — while your stone slides, hold **S** / mouse / the Sweep button. Sweeping melts the
  pebble in front of the stone (watch the glossy brush trail): friction drops, so the stone runs
  farther and straighter.
- **Rules** — a stone that never crosses the hog line is removed; stones leaving the sheet or
  passing the back line are out. After each end, only the team with the stone closest to the
  button scores — one point per stone closer than the opponent's best. The team that did not
  score gets the **hammer** (last stone) next end. Highest score after 4 ends wins.

## The AI skip

The opponent reads the house every throw: it draws to the button, puts up guards when ahead,
and plays takeout weight to remove your counting stone — with a touch of human error so it
stays beatable.

## Technical notes

- Single-file game (`index.html`, ~28 KB): Canvas 2D rendering, hand-rolled physics.
- Physics: ice friction deceleration, spin-induced lateral curl that grows as the stone slows,
  equal-mass near-elastic stone collisions with spin transfer, sub-stepped integration for
  stable impacts, hog-line / back-line / side-line rules.
- Art: procedural pebbled-ice texture, granite stones with coloured handles and soft shadows,
  brush-trail gloss, impact rings and ice spray particles. All original.
- Sound: tiny WebAudio synth (delivery, stone clacks, win chime), mutable. No audio files.
- `?demo=1` loads a staged mid-match scene (used for screenshots).

## Files

- `index.html` — the whole game (also copied to `game/index.html` for the bounty layout)
- `game/index.html` — playable static entry, per bounty deliverables
- `screenshots/` — 4 renders of the game running (demo house, aim preview, sliding stone, after AI throw)
- `screenshot.png` — main preview image
- `LICENSE` — MIT

## Submission status (not yet submitted)

Per the bounty brief, a full entry also needs: a public GitHub repository (created after the
competition opened, OSI licence) with `main.ts` (Node 22) at its root, `vendor/makefun-game.ts`
copied unchanged from the make.fun kit, 3–4 screenshots under `screenshots/`, and the AI
coding-agent transcripts bundled via the kit. Those steps involve the entrant's GitHub account
and wallet signing, so they are left for the owner to approve and complete.

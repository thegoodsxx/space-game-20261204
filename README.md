# STARWARD DRIFT

[![make.fun competition](https://make.fun/badge/best-space-exploration-game-20261204-1200.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)
[![make.fun rank](https://make.fun/badge/best-space-exploration-game-20261204-1200/thegoodsxx/space-game-20261204/rank.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)
[![make.fun reward](https://make.fun/badge/best-space-exploration-game-20261204-1200/thegoodsxx/space-game-20261204/reward.svg)](https://make.fun/bounty/best-space-exploration-game-20261204-1200)

**STARWARD DRIFT** is an offline 2D Canvas space exploration game built for the make.fun competition (`best-space-exploration-game-20261204-1200`).

Explore a seeded 14-site star sector aboard the survey corvette *SSV Wanderer*. Manage thruster drift physics, fuel reserves, hull integrity, and solar storm hazards while charting planets, derelict observatories, fuel depots, and ancient monoliths.

## Gameplay & Mechanics

- **Drift Flight & Fuel Routing**: Thrust and bank across a parallax starfield and cosmic nebula sector (`WASD` / Arrow keys, `Shift` to boost).
- **Solar Scooping & Depots**: Refill fuel slowly inside the corona perimeter of *Helios Prime* and *Vespera Giant*, or dock at frontier fuel depots.
- **Scan & Survey Loop**: Emit an expanding scan wave (`Space` / `E`) that receives an echo ping from nearby uncharted sites, then dock to survey (`F`) and log discoveries into the Discovery Log.
- **Upgrades That Change Your Route**: Early finds unlock *Long-Range Dish (+40% scan)*, *Ion Nozzles (-22% fuel burn)*, *Storm Telemetry*, and *Corona Scoop x2* to support deep outer-rim expeditions.
- **Solar Storms**: Swirling plasma squalls drift across the sector, damaging hull and disrupting navigation.
- **Tactical Star Map**: Toggle full-sector overview (`M`) to inspect fuel safety radius, multi-leg route guidance, and storm positions. Click any planet to set it as your navigation target.

## Source Structure

- `game/index.html` — Page shell and HUD structure (zero external network requests)
- `game/style.css` — Deep-space glassmorphic HUD styling and mission debrief overlay
- `game/world.js` — Deterministic sector generation, 14 sites, stars, solar storms, nebula & planet art
- `game/ship.js` — Drift physics, fuel scooping, scan pulse, survey tether, and vector ship renderer
- `game/log.js` — Discovery log tracking, upgrades, scoring, and toast banners
- `game/hud.js` — Telemetry gauges, radar minimap, target readout, tooltips, and end screens
- `game/main.js` — Game loop, camera tracking, mouse/keyboard controls, WebAudio synth, and shot presets
- `main.ts` — Node 22 entry hand-in script copying `game/` and `screenshots/` and generating `dossier.json` via `vendor/makefun-game.ts`

## Play Locally

Serve `game/` with any static HTTP server (no build step required):

```bash
npx serve game
```

Or run the hand-in bundler:

```bash
mkdir -p /tmp/makefun-out && MAKEFUN_OUTPUT_DIR=/tmp/makefun-out node main.ts
```

Referral link: https://make.fun/r/v4hnemn7

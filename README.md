# BeeKit — Keep Happy Hives, Harvest Honest Honey

A free, single-file beekeeping companion for backyard and small apiaries in India.
No signup, no backend, no tracking — everything is saved in your browser's local storage.

**Live:** https://abhiramunni.github.io/beekit/

## The six cells

1. **My Hives** — colony cards with a health score (strength, queen, stores, recency)
   and a gentle amber flag when a hive has not been opened in 14 days.
2. **Inspect** — a 60-second inspection log: queen/eggs seen, brood pattern,
   temperament, honey stores and a note for future you.
3. **Feed** — sugar-syrup calculator mixed by weight (1:1 build-up, 2:1 winter
   stores, 1:2 stimulative) plus a varroa mite counter with honest thresholds.
4. **Harvest** — frames to kilograms to jars to rupees, with a warning if you
   would take more than about 70% of a colony's frames.
5. **Queen** — the 16-day egg-to-queen calendar with mating-flight and
   first-eggs milestones.
6. **Learn** — an India-edition beekeeper's year (tap a month) and six guides:
   starting out, reading frames, swarms, stings and safety, planting for bees,
   and selling honey honestly.

## Design

Warm editorial palette (ivory paper, espresso ink, amber/bronze/terracotta),
Fraunces + Inter, a honeycomb hex-cell navigation that is structurally unlike
a tab bar or dashboard, Ken Burns AI-generated apiary photography, a cinematic
intro with tap-to-skip (quick on return visits) and a 3-step coach tour.

## Numbers, honestly

- Syrup volumes use standard densities (1:1 ≈ 1.23, 2:1 ≈ 1.32, 1:2 ≈ 1.13).
- Frame weights: European deep frame ≈ 2.5 kg capped, Indian hive bee ≈ 1.2 kg,
  little bee comb ≈ 0.4 kg.
- Mite thresholds: under 1% calm, 1–3% watch, 3%+ treat now.
- Queen development: capped day 9, emerges day 16, laying around day 27.

These are careful estimates from common beekeeping practice, not promises.
Your bees, flowers and weather have the final word.

## Files

- `index.html` — the whole app (single file, inline CSS/JS)
- `beekit-hero.webp`, `beekit-flatlay.webp` — AI-generated photography
- `qa-test.js` — headless jsdom QA suite (50 assertions)
- Guide notes: `HIVES.md`, `INSPECT.md`, `SYRUP.md`, `MITES.md`, `HARVEST.md`,
  `QUEEN.md`, `SEASON.md`, `SAFETY.md`, `PLANTS.md`, `SELLING.md`

## Run the QA

```
NODE_PATH=../sundown/node_modules node qa-test.js
```

## Privacy

No account, no analytics, no server. Hive data never leaves the device.
Erase everything any time with the two-tap "Erase my data" button.

## Licence

MIT — see `LICENSE`.

QA: 50/50 headless jsdom assertions passed, node --check clean (21 Dec 2026).


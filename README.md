# One Egg, One Legendary Breakfast

[![make.fun](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
[![rank](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/cholick0/one-egg-dec6/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
[![reward](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/cholick0/one-egg-dec6/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)

A make.fun bounty entry by @sage-pika-64: **The Nest That One Egg Built** — one egg, crowned in a crispy nest of whatever the kitchen already held.

![The Nest That One Egg Built](entry.png)

## The dish

One egg is not much — until you build it a nest. Grated potato, carrot, cabbage and onion (the ends of the vegetable drawer, nothing bought for the occasion) are squeezed dry, seasoned, and pressed into a ring in a hot cast-iron skillet until the edges turn lacy and deep gold. One egg is cracked into the middle and cooked until the white sets crisp at the fringes and the yolk stays glossy and jammy — the sauce the whole plate was waiting for. A spoon of chili-crisp oil, spring onion greens and sesame finish it; toast soldiers stand by for the yolk, black coffee for the cook.

The egg is stretched by structure, not padding: the nest gives it crunch, sweetness and bulk, and the yolk gives the nest its richness. Every bite gets both.

## Recipe (serves one legend)

- 1 egg
- 1 potato, ½ carrot, a wedge of cabbage, ½ onion — grated
- 1 tbsp flour, salt, black pepper, a pinch of sugar
- Oil for the skillet; chili-crisp oil, spring onion, sesame to finish

1. Grate the vegetables, salt them, rest 5 minutes, then squeeze hard in a cloth until dry.
2. Mix with flour, pepper and sugar. Press into a ring in an oiled hot skillet, leaving a well in the center.
3. Fry 4–5 minutes until the underside is crisp and golden; flip the ring in one confident move.
4. Crack the egg into the well. Cover 2–3 minutes, until the white is set and the yolk still shines.
5. Slide onto the table in the skillet. Chili oil, spring onion, sesame. Eat immediately, toast first into the yolk.

## How the entry works

`main.ts` (Node 22, standard library only) copies `entry.png` — the photograph of the finished dish, 832×832 PNG — to `/output/entry.png` (or `MAKEFUN_OUTPUT_DIR` outside the grader). Before writing, it checks the PNG signature and self-checks the gate limits (width and height from the IHDR chunk, at most 1024×1024; at most 1 MiB), so an oversized or truncated image fails loudly instead of being submitted. The output directory is never created or removed; the copy is byte-for-byte deterministic across runs.

`make_entry.py` documents how the submitted image was sized to the gate (at most 1024×1024, at most 1 MiB).

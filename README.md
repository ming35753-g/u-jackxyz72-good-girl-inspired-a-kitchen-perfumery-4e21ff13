# Good Girl, Inspired: A Kitchen Perfumery Recipe

![make.fun](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13.svg) ![rank](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/ming35753-g/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/rank.svg) ![reward](https://make.fun/badge/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/ming35753-g/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13/reward.svg)

[bounty page](https://make.fun/bounty/u-jackxyz72-good-girl-inspired-a-kitchen-perfumery-4e21ff13)

A small program that writes one short, inspired-by perfume recipe to
`/output/entry.txt`. The recipe uses only the public notes — almond, coffee,
tuberose, jasmine sambac, tonka bean, cacao and vanilla — in perfumer's
alcohol as the carrier. It does not claim to smell identical to the original.

## The recipe

Good Girl, Inspired — Kitchen Perfumery (30.0 g spray)

Use a 0.1 g scale, a clean glass bottle and cosmetic-grade single-note extracts/absolutes. Weigh:
Top: almond 0.3 g, coffee 0.6 g
Heart: tuberose 0.8 g, jasmine sambac 0.7 g
Base: vanilla 1.2 g, tonka bean 0.5 g, cacao 0.4 g
Carrier: perfumer's alcohol 25.5 g
Total 30.0 g (15% scent).

Method: Tare the bottle on the scale and add the alcohol. Swirl in the base notes, then the heart notes, then the top notes. Cap, shake 30 seconds and label with the date. Macerate 3 weeks in a cool, dark cupboard, shaking gently daily in week 1, then leave undisturbed. Decant into a spray bottle: warm florals over a sweet, dark base.

Safety: Inspired by, not identical to, the original. Use cosmetic almond extract, never bitter almond oil, and follow any lower supplier skin limit. Keep away from flames, eyes and broken skin. Patch-test a drop inside the elbow for 24 hours; do not use if it itches, burns or reddens.

## Run

```sh
node main.ts
```

This writes the recipe to `/output/entry.txt` (falling back to
`./output/entry.txt` when `/output` is not writable) and prints it, with its
character count. The recipe is at most 1000 characters.

# The Arcana

A browser-based tarot reading for reflection, built with React, TypeScript, and Vite.

## Run locally

```sh
npm install
npm run dev
```

Run `npm test`, `npm run lint`, and `npm run build` to verify changes.
GitHub Actions runs the tests on pushes and pull requests using Node.js 26.

Styles are written in SCSS and compiled by Vite using Sass. Component-specific styles live alongside their components; shared styles remain in `src/App.scss`.

## Readings

Choose from 13 readings, optionally enable reversed cards, and select face-down cards yourself or let the app choose them. The Rider–Waite–Smith booklet's Celtic Cross includes a chosen significator and a guided or automatic shuffle-and-cut ritual. The separate article-style Celtic Cross draws ten cards without a chosen significator.

You can go back to change earlier choices. Returning to the drawing choice clears selected cards; returning to the booklet ritual starts it again.

The Learn tarot section introduces the deck and reading basics, and provides a searchable card library with upright and reversed meanings.

Card interpretations and the booklet-style Celtic Cross are informed by the [Rider-Waite-Smith booklet](https://steve-p.org/cards/Rider-Waite-Smith%20Tarot%20LWB.pdf). The other spreads are adaptations informed by [Wicca Academy's spread guide](https://wiccaacademy.com/tarot-spreads/). The card illustrations and guidance, including the Yes or No interpretations, are original and intended for reflection.

Readings exist only in the current browser session: they are not saved or sent to a service. They are intended for reflection, not as professional advice or certain predictions.

# The Arcana

A browser-based tarot reading for reflection, built with React, TypeScript, and Vite.

## Run locally

```sh
npm install
npm run dev
```

Run `npm test`, `npm run lint`, and `npm run build` to verify changes.

Styles are written in SCSS and compiled by Vite using Sass. Component-specific styles live alongside their components; shared styles remain in `src/App.scss`.

## Readings

Choose a three-card theme or the Celtic Cross, optionally enable reversed cards, and select face-down cards. The Celtic Cross includes a chosen significator and an optional guided shuffle-and-cut ritual.

The Learn tarot section introduces the deck and reading basics, and provides a searchable card library with upright and reversed meanings.

Card interpretations and the Celtic Cross are informed by the [Rider-Waite-Smith booklet](https://steve-p.org/cards/Rider-Waite-Smith%20Tarot%20LWB.pdf). The three-card themes adapt those interpretations and are not presented as the booklet's own spread. The card illustrations and guidance are original.

Readings exist only in the current browser session: they are not saved or sent to a service. They are intended for reflection, not as professional advice or certain predictions.

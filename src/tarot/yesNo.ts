import type { Card, Suit } from './deck'

type Lean = 'Leans yes' | 'Leans no' | 'Not clear just yet'
type Leans = readonly [upright: Lean, reversed: Lean]

const yes = 'Leans yes'
const no = 'Leans no'
const unclear = 'Not clear just yet'

const major: readonly Leans[] = [
  [unclear, no], [yes, no], [unclear, unclear], [yes, yes], [yes, unclear],
  [yes, yes], [yes, no], [yes, no], [yes, unclear], [unclear, unclear],
  [yes, unclear], [yes, unclear], [unclear, unclear], [unclear, unclear],
  [yes, no], [no, no], [no, no], [yes, no], [unclear, unclear],
  [yes, unclear], [yes, unclear], [yes, unclear],
]

const minor: Record<Suit, readonly Leans[]> = {
  Wands: [
    [yes, unclear], [unclear, unclear], [yes, yes], [yes, yes], [unclear, no],
    [yes, unclear], [yes, unclear], [yes, no], [yes, unclear], [no, no],
    [yes, unclear], [yes, unclear], [yes, no], [yes, no],
  ],
  Cups: [
    [yes, unclear], [yes, no], [yes, unclear], [unclear, yes], [no, yes],
    [unclear, unclear], [unclear, yes], [unclear, unclear], [yes, unclear],
    [yes, no], [yes, unclear], [yes, no], [yes, unclear], [yes, no],
  ],
  Swords: [
    [yes, no], [unclear, no], [no, no], [unclear, yes], [no, no],
    [yes, yes], [unclear, yes], [no, no], [no, no], [no, unclear],
    [yes, no], [yes, no], [yes, no], [yes, no],
  ],
  Pentacles: [
    [yes, no], [unclear, unclear], [yes, no], [yes, no], [no, no],
    [yes, no], [unclear, unclear], [yes, no], [yes, no], [yes, no],
    [yes, no], [yes, no], [yes, no], [yes, no],
  ],
}

export function yesNoLean(card: Card, orientation: 'upright' | 'reversed'): Lean {
  if (card.rank === undefined) throw new Error(`Missing rank for ${card.name}`)
  const leans = card.arcana === 'major'
    ? major[card.rank]
    : card.suit && minor[card.suit][card.rank - 1]
  if (!leans) throw new Error(`Missing yes or no guidance for ${card.name}`)
  return leans[orientation === 'upright' ? 0 : 1]
}

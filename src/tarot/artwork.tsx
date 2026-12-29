import type { Card, Suit } from './deck'

// Each line drawing is an original symbolic interpretation, not a reproduction of a deck.
const majorPaths: readonly string[][] = [
  ['M55 139l12-22 8 2 7 20m-14-23 5-24 13 14 15 3m-28-15-9 13-14 3m25-16a7 7 0 1 0 0-14 7 7 0 0 0 0 14', 'M97 80l11 59M101 78l7-6 7 6-7 6zM42 145h78'],
  ['M80 76v42m-11 0h22m-30 20h38M55 122h50l-5 16H60z', 'M65 82c0-10 15-10 15 0 0 10 15 10 15 0s-15-10-15 0c0 10-15 10-15 0z'],
  ['M47 140V76h15v64m36 0V76h15v64M42 141h76M68 113l12-5 12 5v21l-12-5-12 5z', 'M91 82a17 17 0 1 1-19-20 14 14 0 0 0 19 20z'],
  ['M51 137c6-27 18-40 29-40s23 13 29 40M63 92l4-16 13 9 13-9 4 16z', 'M80 140v-29m0 15c-10-1-15-7-17-14 10 0 16 5 17 14zm0-6c8-1 13-7 15-13-9 0-14 5-15 13z'],
  ['M49 140V91l13-10 18 9 18-9 13 10v49M61 140v-27h38v27M43 141h74', 'M65 79l4-15 11 8 11-8 4 15z'],
  ['M80 68v48m-10-39h20M63 92h34M56 133l35-27m-26 8 32 23', 'M53 127a7 7 0 1 0 0 14 7 7 0 0 0 0-14zm48 0a7 7 0 1 0 0 14 7 7 0 0 0 0-14z'],
  ['M80 137C72 128 53 116 53 99c0-17 20-20 27-6 7-14 27-11 27 6 0 17-19 29-27 38z', 'M46 83l-9-8m77 8 9-8M80 76V65'],
  ['M50 104h60l-6 25H56zM59 104l6-18h30l6 18M66 145a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm28 0a10 10 0 1 0 0-20 10 10 0 0 0 0 20z', 'M70 81l10-17 10 17'],
  ['M54 103c0-17 11-29 26-29s26 12 26 29-12 32-26 40c-14-8-26-23-26-40z', 'M63 101l9 5m25-5-9 5m-17 14q9 8 18 0M73 94h1m12 0h1'],
  ['M66 138h28l-5-46H71zM72 92l8-10 8 10M80 82V66M61 140h38', 'M77 105l3-6 3 6-3 10z'],
  ['M80 69a34 34 0 1 0 0 68 34 34 0 0 0 0-68zm0 10a24 24 0 1 0 0 48 24 24 0 0 0 0-48z', 'M80 69v68M46 103h68M56 79l48 48m0-48-48 48'],
  ['M80 71v63m-24 4h48M52 91h56M62 91l-14 28h28zM98 91l-14 28h28z', 'M72 71l8-8 8 8'],
  ['M61 70h38M80 70v20m0 0-14 17 14 15 14-15zM80 122v14m-7 5a7 7 0 1 0 14 0 7 7 0 0 0-14 0z', 'M61 70v-8m38 8v-8'],
  ['M57 142l38-70M83 73q23-10 29 9-16-5-24 7', 'M49 142h62M66 116l16 8'],
  ['M60 86h18l-3 19H63zM82 112h18l-3 19H85zM70 105c8 2 20 2 20 7', 'M80 69v14m-7-7h14M60 140h40'],
  ['M59 84q-14-8-14-23 16 4 21 17m35 6q14-8 14-23-16 4-21 17', 'M58 91q22-18 44 0v30l-22 18-22-18zM69 105h1m20 0h1M70 124q10 6 20 0'],
  ['M59 140V92l21-18 21 18v48zM68 104h24v36H68zM51 140h58', 'M92 65 78 90h11l-9 19 25-28H94z'],
  ['M80 68l5 15 16 1-13 10 5 16-13-10-13 10 5-16-13-10 16-1z', 'M51 133q14-8 28 0t30 0M56 141q12-6 24 0t24 0'],
  ['M89 69a23 23 0 1 0 14 41 20 20 0 0 1-14-41z', 'M48 140V99l9-10 9 10v41m28 0V99l9-10 9 10v41M43 141h74'],
  ['M80 86a19 19 0 1 0 0 38 19 19 0 0 0 0-38z', 'M80 68v11m0 52v11M43 105h11m52 0h11M54 79l8 8m36 36 8 8m0-52-8 8m-36 36-8 8'],
  ['M51 96l38-16v32L51 99zM89 87l12-7v33l-12-7M59 101l7 24h10l-6-27', 'M108 87l8-6m-8 16h11m-11 10 8 6'],
  ['M80 67c-21 0-35 16-35 37s14 37 35 37 35-16 35-37-14-37-35-37z', 'M80 76l7 19 19 2-15 12 5 19-16-11-16 11 5-19-15-12 19-2z'],
]

const suitPaths: Record<Suit, string> = {
  Wands: 'M-6 12 6-12M3-12l3-3 3 3-3 3zM-8 5q-5-4-7-1 2 5 7 5',
  Cups: 'M-9-12H9q0 17-9 17t-9-17zm9 17v7m-7 0H7',
  Swords: 'M0-15 4 3 0 7-4 3zm-8 20H8M0 5v10',
  Pentacles: 'M0-14a14 14 0 1 0 0 28 14 14 0 0 0 0-28zm0 4 3 8h8L5 3l2 8-7-5-7 5 2-8-6-5h8z',
}

export function CardArtwork({ card }: { card: Card }) {
  const rank = card.rank ?? 1
  const isCourt = card.arcana === 'minor' && rank > 10
  const count = Math.min(rank, 10)
  return (
    <svg viewBox="0 0 160 220" role="img" aria-label={`${card.name} symbolic illustration`}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <rect x="7" y="7" width="146" height="206" rx="70" strokeWidth=".7" />
        <path d="M22 182V83C22 49 48 22 80 22s58 27 58 61v99M29 182h102M35 187h90" strokeWidth=".7" />
        <circle cx="80" cy="104" r="44" strokeWidth=".5" strokeDasharray="1 4" />
        <path d="M80 34v12M80 162v12M17 104h12M131 104h12" strokeWidth=".7" />
        {card.arcana === 'major' ? majorPaths[rank].map((path, index) => <path key={index} d={path} strokeWidth="1.4" />) : (
          isCourt ? (
            <g>
              <path d={suitPaths[card.suit!]} transform="translate(80 107) scale(1.7)" strokeWidth="1" />
              <path d={['M69 74l3-9 8 6 8-6 3 9z', 'M65 74l5-12 10 7 10-7 5 12z', 'M64 74l4-15 12 9 12-9 4 15z', 'M62 74l5-18 13 10 13-10 5 18z'][rank - 11]} strokeWidth="1.3" />
              <path d={`M${60 - (rank - 11) * 2} 138q20 ${8 + rank - 11} ${40 + (rank - 11) * 4} 0`} strokeWidth="1" />
            </g>
          ) : Array.from({ length: count }, (_, index) => {
            const angle = (index / count) * Math.PI * 2 - Math.PI / 2
            const radius = count === 1 ? 0 : count < 4 ? 25 : 30
            return <path key={index} d={suitPaths[card.suit!]} transform={`translate(${80 + Math.cos(angle) * radius} ${104 + Math.sin(angle) * radius}) scale(${count > 5 ? .55 : .8})`} strokeWidth="1.4" />
          })
        )}
      </g>
    </svg>
  )
}

import { describe, expect, it } from 'vitest'
import { spreads } from './spreads'
import { cut, shuffle } from './shuffle'

describe('spread definitions', () => {
  it('uses the requested three-card themes and booklet Celtic Cross order', () => {
    expect(spreads['past-present-future'].positions.map((p) => p.label)).toEqual(['Past', 'Present', 'Future'])
    expect(spreads['situation-action-outcome'].positions.map((p) => p.label)).toEqual(['Situation', 'Action', 'Outcome'])
    expect(spreads['mind-body-spirit'].positions.map((p) => p.label)).toEqual(['Mind', 'Body', 'Spirit'])
    expect(spreads['celtic-cross'].positions.map((p) => p.id)).toEqual([
      'influence', 'obstacle', 'ideal', 'foundation', 'behind', 'before', 'attitude', 'environment', 'hopes-fears', 'outcome',
    ])
  })
})

describe('deck operations', () => {
  it('shuffles without changing the original and keeps every card', () => {
    const cards = [1, 2, 3, 4]
    expect(shuffle(cards, () => 0)).toEqual([2, 3, 4, 1])
    expect(cards).toEqual([1, 2, 3, 4])
  })
  it('cuts at the selected point without changing the original', () => {
    const cards = [1, 2, 3, 4]
    expect(cut(cards, 2)).toEqual([3, 4, 1, 2])
    expect(cards).toEqual([1, 2, 3, 4])
  })
  it('rejects invalid randomness and cut positions', () => {
    expect(() => shuffle([1, 2], () => 1)).toThrow()
    expect(() => shuffle([1, 2], () => NaN)).toThrow()
    expect(() => cut([1, 2], 3)).toThrow()
    expect(() => cut([1, 2], 1.5)).toThrow()
  })
})

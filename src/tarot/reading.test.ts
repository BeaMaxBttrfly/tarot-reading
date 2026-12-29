import { describe, expect, it } from 'vitest'
import { deck } from './deck'
import { initialReadingState, readingReducer } from './reading'
import type { ReadingState } from './reading'

function celtic(): ReadingState {
  let state = initialReadingState()
  state = readingReducer(state, { type: 'spread', id: 'celtic-cross' })
  return readingReducer(state, { type: 'start', cards: deck, significatorId: deck[0].id, facing: 'right' })
}

describe('reading flow', () => {
  it('excludes the chosen significator and requires six separate shuffle-and-cut cycles', () => {
    let state = celtic()
    expect(state.remaining).toHaveLength(77)
    expect(state.remaining.some((card) => card.id === deck[0].id)).toBe(false)
    expect(readingReducer(state, { type: 'reset' })).toEqual(initialReadingState())
    expect(() => readingReducer(state, { type: 'cut', index: 1 })).toThrow()
    for (let i = 0; i < 6; i++) {
      state = readingReducer(state, { type: 'shuffle', cards: [...state.remaining].reverse() })
      expect(state.stage).toBe('ritual')
      state = readingReducer(state, { type: 'cut', index: 1 })
    }
    expect(state.stage).toBe('drawing')
    expect(state.ritualStep).toBe(12)
  })

  it('allows the same shuffle and cut sequence to run automatically', () => {
    let state = celtic()
    const steps = Array.from({ length: 6 }, () => [
      { type: 'shuffle' as const, cards: [...state.remaining].reverse() },
      { type: 'cut' as const, index: 1 },
    ]).flat()
    state = readingReducer(state, { type: 'automatic', steps })
    expect(state.stage).toBe('drawing')
    expect(state.remaining).toHaveLength(77)
    expect(state.remaining.some((card) => card.id === deck[0].id)).toBe(false)
  })

  it('draws distinct cards in order and never reverses them when disabled', () => {
    let state = readingReducer(initialReadingState(), { type: 'start', cards: deck })
    for (let i = 0; i < 3; i++) state = readingReducer(state, { type: 'draw', index: 0, reversed: true })
    expect(state.drawn.map((item) => item.card.id)).toEqual(deck.slice(0, 3).map((card) => card.id))
    expect(state.drawn.map((item) => item.position.id)).toEqual(['past', 'present', 'future'])
    expect(state.drawn.every((item) => item.orientation === 'upright')).toBe(true)
    expect(state.stage).toBe('ready')
    expect(() => readingReducer(state, { type: 'draw', index: 0, reversed: false })).toThrow()
    expect(readingReducer(state, { type: 'reset' })).toEqual(initialReadingState())
  })

  it('rejects invalid selections and allows reversal when enabled', () => {
    let state = readingReducer(initialReadingState(), { type: 'reversals', enabled: true })
    state = readingReducer(state, { type: 'start', cards: deck })
    expect(() => readingReducer(state, { type: 'draw', index: 78, reversed: false })).toThrow()
    state = readingReducer(state, { type: 'draw', index: 1, reversed: true })
    expect(state.drawn[0].orientation).toBe('reversed')
    expect(readingReducer(state, { type: 'reset' })).toEqual(initialReadingState())
  })
})

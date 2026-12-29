import { deck } from './deck'
import type { Card } from './deck'
import { cut } from './shuffle'
import { spreads } from './spreads'
import type { Position, SpreadId } from './spreads'

export type DrawnCard = { card: Card; position: Position; orientation: 'upright' | 'reversed' }
type RitualAction = { type: 'shuffle'; cards: readonly Card[] } | { type: 'cut'; index: number }
export type ReadingState = {
  stage: 'setup' | 'ritual' | 'drawing' | 'ready' | 'results'
  spreadId: SpreadId
  reversals: boolean
  significator: Card | null
  facing: 'left' | 'right'
  remaining: readonly Card[]
  drawingDeck: readonly Card[]
  drawn: readonly DrawnCard[]
  ritualStep: number
}
export type ReadingAction =
  | { type: 'spread'; id: SpreadId }
  | { type: 'reversals'; enabled: boolean }
  | { type: 'start'; cards: readonly Card[]; significatorId?: string; facing?: 'left' | 'right' }
  | RitualAction
  | { type: 'automatic'; steps: readonly RitualAction[] }
  | { type: 'draw'; index: number; reversed: boolean }
  | { type: 'reveal' }
  | { type: 'back-to-setup' }
  | { type: 'back-to-ritual' }
  | { type: 'restart-drawing' }
  | { type: 'back-to-ready' }
  | { type: 'reset' }

export function initialReadingState(): ReadingState {
  return { stage: 'setup', spreadId: 'past-present-future', reversals: false, significator: null, facing: 'right', remaining: [], drawingDeck: [], drawn: [], ritualStep: 0 }
}

function requireStage(state: ReadingState, stage: ReadingState['stage']) {
  if (state.stage !== stage) throw new Error(`Expected ${stage} stage, got ${state.stage}`)
}

function validatePermutation(current: readonly Card[], next: readonly Card[]) {
  const expected = new Set(current.map((card) => card.id))
  if (next.length !== current.length || new Set(next.map((card) => card.id)).size !== current.length ||
    next.some((card) => !expected.has(card.id))) throw new Error('Deck must contain the same unique cards')
}

export function readingReducer(state: ReadingState, action: ReadingAction): ReadingState {
  switch (action.type) {
    case 'reset':
      return initialReadingState()
    case 'spread':
      requireStage(state, 'setup')
      return { ...state, spreadId: action.id }
    case 'reversals':
      requireStage(state, 'setup')
      return { ...state, reversals: action.enabled }
    case 'start': {
      requireStage(state, 'setup')
      validatePermutation(deck, action.cards)
      const significator = state.spreadId === 'celtic-cross'
        ? deck.find((card) => card.id === action.significatorId)
        : null
      if (state.spreadId === 'celtic-cross' && !significator) throw new Error('Choose a significator')
      const remaining = action.cards.filter((card) => card.id !== significator?.id)
      return {
        ...state,
        stage: significator ? 'ritual' : 'drawing',
        significator: significator ?? null,
        facing: state.spreadId === 'celtic-cross' ? action.facing ?? 'right' : 'right',
        remaining,
        drawingDeck: significator ? [] : remaining,
      }
    }
    case 'shuffle':
      requireStage(state, 'ritual')
      if (state.ritualStep % 2 !== 0) throw new Error('Cut the deck before shuffling again')
      validatePermutation(state.remaining, action.cards)
      return { ...state, remaining: [...action.cards], ritualStep: state.ritualStep + 1 }
    case 'cut': {
      requireStage(state, 'ritual')
      if (state.ritualStep % 2 !== 1) throw new Error('Shuffle the deck before cutting')
      const ritualStep = state.ritualStep + 1
      const remaining = cut(state.remaining, action.index)
      return { ...state, remaining, drawingDeck: ritualStep === 12 ? remaining : state.drawingDeck, ritualStep, stage: ritualStep === 12 ? 'drawing' : 'ritual' }
    }
    case 'automatic': {
      requireStage(state, 'ritual')
      if (action.steps.length !== 12 - state.ritualStep) throw new Error('Complete every remaining ritual step')
      return action.steps.reduce(readingReducer, state)
    }
    case 'draw': {
      requireStage(state, 'drawing')
      if (!Number.isInteger(action.index) || action.index < 0 || action.index >= state.remaining.length) throw new RangeError('Invalid card selection')
      const card = state.remaining[action.index]
      const position = spreads[state.spreadId].positions[state.drawn.length]
      const drawn: DrawnCard[] = [...state.drawn, { card, position, orientation: state.reversals && action.reversed ? 'reversed' : 'upright' }]
      return {
        ...state,
        remaining: state.remaining.filter((_, index) => index !== action.index),
        drawn,
        stage: drawn.length === spreads[state.spreadId].positions.length ? 'ready' : 'drawing',
      }
    }
    case 'reveal':
      requireStage(state, 'ready')
      return { ...state, stage: 'results' }
    case 'back-to-setup':
      if (state.stage !== 'ritual' && (state.stage !== 'drawing' || state.drawn.length > 0)) throw new Error('Cannot return to setup from this stage')
      return { ...state, stage: 'setup', remaining: [], drawingDeck: [], drawn: [], ritualStep: 0 }
    case 'back-to-ritual':
      requireStage(state, 'drawing')
      if (state.spreadId !== 'celtic-cross' || state.drawn.length > 0) throw new Error('Cannot restart the ritual from this stage')
      return { ...state, stage: 'ritual', remaining: state.drawingDeck, drawingDeck: [], ritualStep: 0 }
    case 'restart-drawing':
      if (state.stage !== 'drawing' && state.stage !== 'ready') throw new Error('Cannot restart drawing from this stage')
      return { ...state, stage: 'drawing', remaining: state.drawingDeck, drawn: [] }
    case 'back-to-ready':
      requireStage(state, 'results')
      return { ...state, stage: 'ready' }
  }
}

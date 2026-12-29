import type { Dispatch } from 'react'
import type { ReadingAction, ReadingState } from '../tarot/reading'
import { shuffle } from '../tarot/shuffle'
import './ReadingRitual.scss'

export function ReadingRitual({ state, dispatch, onAutomatic }: { state: ReadingState; dispatch: Dispatch<ReadingAction>; onAutomatic: () => void }) {
  const role = state.ritualStep < 6 ? 'reader' : 'querent'
  const cycle = Math.floor((state.ritualStep % 6) / 2) + 1
  const isShuffle = state.ritualStep % 2 === 0
  return (
    <section className="flow-section ritual-section">
      <p className="eyebrow">THE RITUAL</p>
      <h1>Make space for <em>the question.</em></h1>
      <p className="lead">The booklet asks both the reader and the person asking the question (the querent) to shuffle and cut three times each. You can take both roles, or let us do it for you.</p>
      <div className="ritual-card" aria-hidden="true"><span>✦</span><strong>☾</strong><span>✦</span></div>
      <p className="ritual-progress" aria-live="polite">{role.toUpperCase()} &nbsp; · &nbsp; ROUND {cycle} OF 3</p>
      <p>{isShuffle ? 'Shuffle the remaining cards.' : 'Cut the remaining deck.'}</p>
      {isShuffle
        ? <button className="primary-button" onClick={() => dispatch({ type: 'shuffle', cards: shuffle(state.remaining, Math.random) })}>Shuffle the deck</button>
        : <button className="primary-button" onClick={() => dispatch({ type: 'cut', index: Math.floor(Math.random() * (state.remaining.length - 1)) + 1 })}>Cut the deck</button>}
      <button className="text-button" onClick={onAutomatic}>Complete the ritual automatically →</button>
      <button className="text-button" onClick={() => dispatch({ type: 'back-to-setup' })}>← Back to setup</button>
    </section>
  )
}

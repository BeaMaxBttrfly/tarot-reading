import { useEffect, useRef } from 'react'
import type { Dispatch } from 'react'
import type { ReadingAction, ReadingState } from '../tarot/reading'
import { spreads } from '../tarot/spreads'
import './CardPicker.scss'

export function CardPicker({ state, dispatch }: { state: ReadingState; dispatch: Dispatch<ReadingAction> }) {
  const total = spreads[state.spreadId].positions.length
  const ready = state.stage === 'ready'
  const firstCard = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (state.drawn.length > 0 && !ready) firstCard.current?.focus()
  }, [state.drawn.length, ready])

  return (
    <section className="flow-section draw-section">
      <p className="eyebrow">DRAW YOUR CARDS</p>
      <h1>Trust what <em>draws you in.</em></h1>
      <p className="lead">Now it’s time to choose your cards! Take as long as you need and pick the ones you feel drawn to.</p>
      <p className="draw-progress" aria-live="polite">{ready ? 'Your cards are ready' : `Choose card ${state.drawn.length + 1} of ${total}`}</p>
      <div className="drawn-slots" aria-hidden="true">
        {Array.from({ length: total }, (_, index) => <div className={`drawn-slot ${index < state.drawn.length ? 'filled' : ''}`} key={index}>{index < state.drawn.length ? '✦' : index + 1}</div>)}
      </div>
      {ready ? <button className="primary-button" onClick={() => dispatch({ type: 'reveal' })}>Reveal my reading <span aria-hidden="true">↗</span></button> : (
        <>
          <p className="fine-print">SCROLL TO EXPLORE THE DECK &nbsp; →</p>
          <div className="deck-scroll" role="group" aria-label="Face-down deck">
            {state.remaining.map((card, index) => <button ref={index === 0 ? firstCard : undefined} key={card.id} className="deck-card" aria-label={`Choose card ${index + 1}`} onClick={() => dispatch({ type: 'draw', index, reversed: Math.random() < 0.5 })}><span aria-hidden="true">✦<b>☾</b>✦</span></button>)}
          </div>
        </>
      )}
    </section>
  )
}

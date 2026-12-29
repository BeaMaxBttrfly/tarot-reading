import { useEffect, useRef, useState } from 'react'
import type { Dispatch } from 'react'
import type { ReadingAction, ReadingState } from '../tarot/reading'
import { spreads } from '../tarot/spreads'
import './CardPicker.scss'

export function CardPicker({ state, dispatch }: { state: ReadingState; dispatch: Dispatch<ReadingAction> }) {
  const total = spreads[state.spreadId].positions.length
  const ready = state.stage === 'ready'
  const [choosingOwn, setChoosingOwn] = useState(false)
  const firstCard = useRef<HTMLButtonElement>(null)
  const choiceButton = useRef<HTMLButtonElement>(null)
  const returningToChoice = useRef(false)

  useEffect(() => {
    if (choosingOwn && !ready) firstCard.current?.focus()
  }, [choosingOwn, state.drawn.length, ready])

  useEffect(() => {
    if (!choosingOwn && !ready && returningToChoice.current) {
      choiceButton.current?.focus()
      returningToChoice.current = false
    }
  }, [choosingOwn, ready])

  function chooseForMe() {
    for (let i = 0; i < total - state.drawn.length; i++) {
      dispatch({
        type: 'draw',
        index: Math.floor(Math.random() * (state.remaining.length - i)),
        reversed: Math.random() < 0.5,
      })
    }
  }

  return (
    <section className="flow-section draw-section">
      <p className="eyebrow">DRAW YOUR CARDS</p>
      <h1>{choosingOwn ? <>Trust what <em>draws you in.</em></> : <>Let’s draw <em>your cards.</em></>}</h1>
      <p className="lead">{ready ? 'Your cards are ready whenever you are.' : choosingOwn ? 'Now it’s time to choose your cards! Take as long as you need and pick the ones you feel drawn to.' : 'Would you like to choose your own cards, or shall we choose them for you?'}</p>
      {!choosingOwn && !ready ? (
        <div className="draw-options">
          <button ref={choiceButton} className="primary-button" onClick={() => setChoosingOwn(true)}>Choose my own cards</button>
          <button className="secondary-button" onClick={chooseForMe}>Choose for me</button>
        </div>
      ) : (
        <>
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
        </>
      )}
      {!choosingOwn && !ready ? (
        <button className="text-button" onClick={() => dispatch({ type: state.spreadId === 'celtic-cross' ? 'back-to-ritual' : 'back-to-setup' })}>
          ← Back to {state.spreadId === 'celtic-cross' ? 'the ritual' : 'setup'}
        </button>
      ) : (
        <button className="text-button" onClick={() => {
          returningToChoice.current = true
          setChoosingOwn(false)
          dispatch({ type: 'restart-drawing' })
        }}>← Back to drawing choice{state.drawn.length > 0 ? ' (clears selected cards)' : ''}</button>
      )}
    </section>
  )
}

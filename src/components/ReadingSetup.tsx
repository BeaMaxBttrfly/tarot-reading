import type { Dispatch } from 'react'
import { deck } from '../tarot/deck'
import type { ReadingAction, ReadingState } from '../tarot/reading'
import { spreadGroups, spreads } from '../tarot/spreads'
import type { SpreadId } from '../tarot/spreads'
import './ReadingSetup.scss'

type Props = {
  state: ReadingState
  dispatch: Dispatch<ReadingAction>
  significator: string
  facing: 'left' | 'right'
  onSignificatorChange: (id: string) => void
  onFacingChange: (facing: 'left' | 'right') => void
  onBack: () => void
  onStart: (significatorId: string | undefined, facing: 'left' | 'right') => void
}

export function ReadingSetup({ state, dispatch, significator, facing, onSignificatorChange, onFacingChange, onBack, onStart }: Props) {
  const celtic = state.spreadId === 'celtic-cross'
  return (
    <section className="flow-section setup-section">
      <p className="eyebrow">SET YOUR INTENTION</p>
      <h1>Choose your <em>spread.</em></h1>
      <p className="lead">Take a breath, think about your question, and choose whichever reading feels right for you.</p>
      <fieldset className="spread-catalog">
        <legend className="field-label">SELECT YOUR READING</legend>
        {spreadGroups.map((group, index) => (
          <fieldset className="spread-group" key={group}>
            <legend>{group}</legend>
            <div className="spread-options">
              {(Object.keys(spreads) as SpreadId[]).filter((id) => spreads[id].group === group).map((id) => (
                <label className={`spread-option ${state.spreadId === id ? 'selected' : ''}`} key={id}>
                  <input type="radio" name="spread" checked={state.spreadId === id} onChange={() => dispatch({ type: 'spread', id })} />
                  <span className="option-symbol" aria-hidden="true">{['☾', '✧', '☼', '✥'][index]}</span>
                  <span><strong>{spreads[id].name}</strong><small>{spreads[id].description}</small></span>
                  <span className="option-check" aria-hidden="true">✦</span>
                </label>
              ))}
            </div>
          </fieldset>
        ))}
      </fieldset>
      <label className="reversal-option"><input type="checkbox" checked={state.reversals} onChange={(event) => dispatch({ type: 'reversals', enabled: event.target.checked })} /><span><strong>Include reversed cards</strong><small>Want to explore the meanings of cards drawn upside down? You can include those too.</small></span></label>
      {celtic && (
        <div className="significator-fields">
          <p>First, choose a card to represent you or your question. This will stay at the heart of your spread.</p>
          <label>Choose a significator<select value={significator} onChange={(event) => onSignificatorChange(event.target.value)}><option value="">Select a card</option>{deck.map((card) => <option key={card.id} value={card.id}>{card.name}</option>)}</select></label>
          <label>Which way does it face?<select value={facing} onChange={(event) => onFacingChange(event.target.value === 'left' ? 'left' : 'right')}><option value="right">Right</option><option value="left">Left</option></select></label>
        </div>
      )}
      <button className="primary-button" disabled={celtic && !significator} onClick={() => onStart(significator || undefined, facing)}>Begin drawing <span aria-hidden="true">↗</span></button>
      <button className="text-button" onClick={onBack}>← Back to welcome</button>
      <p className="fine-print">The booklet Celtic Cross follows the Rider–Waite–Smith layout. Other spreads are adaptations.</p>
    </section>
  )
}

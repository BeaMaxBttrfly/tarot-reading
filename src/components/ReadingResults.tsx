import { CardArtwork } from '../tarot/artwork'
import type { ReadingState } from '../tarot/reading'
import { spreads } from '../tarot/spreads'
import './ReadingResults.scss'

export function ReadingResults({ state, onReset }: { state: ReadingState; onReset: () => void }) {
  const celtic = state.spreadId === 'celtic-cross'
  return (
    <section className="flow-section results-section" aria-label="Your reading">
      <p className="eyebrow">YOUR READING</p>
      <h1>Your reading, <em>revealed.</em></h1>
      <p className="lead">Here’s a little starting point for your reflections. Take your time and explore what these cards mean to you.</p>
      <p className="result-spread">✦ &nbsp; {spreads[state.spreadId].name.toUpperCase()} &nbsp; ✦</p>
      {state.significator && <div className="significator-summary">YOUR SIGNIFICATOR <strong>{state.significator.name}</strong><span>Facing {state.facing}</span></div>}
      {celtic && state.significator && (
        <div className={`cross-layout facing-${state.facing}`} role="group" aria-label="Celtic Cross layout">
          <div className="cross-card cross-significator" aria-label={`Significator: ${state.significator.name}`}>
            <CardArtwork card={state.significator} /><span>S · {state.significator.name}</span>
          </div>
          {state.drawn.map(({ card, position, orientation }, index) => (
            <div className={`cross-card cross-${position.id} ${orientation}`} key={card.id} aria-label={`${position.label}: ${card.name}, ${orientation}`}>
              <CardArtwork card={card} /><span>{index + 1} · {card.name}</span>
            </div>
          ))}
        </div>
      )}
      <div className={`results-grid ${celtic ? 'celtic-grid' : ''} facing-${state.facing}`}>
        {state.drawn.map(({ card, position, orientation }, index) => (
          <article className={`result-card position-${position.id}`} key={card.id}>
            <div className="result-label"><span>{String(index + 1).padStart(2, '0')}</span><h2>{position.label}</h2></div>
            <div className={`card-face ${orientation}`}><CardArtwork card={card} /><span className="card-title">{card.name}</span></div>
            <div className="result-copy"><h3>{card.name}</h3><span className="orientation">{orientation === 'reversed' ? 'Reversed' : 'Upright'}</span><p>{position.framing}</p><p>{card[orientation]}</p></div>
          </article>
        ))}
      </div>
      <button className="secondary-button" onClick={onReset}>Start a new reading &nbsp; ↗</button>
      <p className="fine-print">A LITTLE GUIDANCE, NOT A CERTAINTY &nbsp; ✦</p>
    </section>
  )
}

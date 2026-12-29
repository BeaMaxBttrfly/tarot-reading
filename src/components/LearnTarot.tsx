import { useState } from 'react'
import { CardArtwork } from '../tarot/artwork'
import { deck } from '../tarot/deck'
import './LearnTarot.scss'

export function LearnTarot({ onBack }: { onBack: () => void }) {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const search = query.trim().toLowerCase()
  const cards = deck.filter((card) =>
    card.name.toLowerCase().includes(search) &&
    (category === 'all' || (category === 'major' ? card.arcana === 'major' : card.suit === category)),
  )

  return (
    <section className="flow-section learn-section">
      <button className="text-button learn-back" onClick={onBack}>← Back to welcome</button>
      <p className="eyebrow">LEARN TAROT</p>
      <h1>Let’s learn <em>tarot.</em></h1>
      <p className="lead">Whether you’re brand new to tarot or just need a little refresher, you’re in the right place.</p>

      <div className="learn-guide">
        <article>
          <h2>Major and Minor Arcana</h2>
          <p>A tarot deck has 78 cards. The 22 Major Arcana explore bigger themes and experiences, while the 56 Minor Arcana can help you reflect on the details of everyday life.</p>
        </article>
        <article>
          <h2>Meet the suits</h2>
          <p>The Minor Arcana have four suits: Wands often speak to creativity and action, Cups to emotions and connection, Swords to thoughts and challenges, and Pentacles to practical and material matters. Each suit has cards from Ace to Ten, plus Page, Knight, Queen and King.</p>
        </article>
        <article>
          <h2>Upright and reversed</h2>
          <p>A card drawn upside down is called reversed. It can offer a different interpretation rather than simply the opposite of its upright meaning. You can choose whether to include reversals in your reading.</p>
        </article>
        <article>
          <h2>Putting a reading together</h2>
          <p>Think about a question, choose a spread, then consider each card alongside its position and the cards around it. The three-card spreads here are adaptations; the Celtic Cross follows the Rider–Waite–Smith booklet’s layout. Treat your reading as a starting point for reflection, not a fixed prediction.</p>
        </article>
      </div>

      <div className="library-heading">
        <p className="eyebrow">GET TO KNOW THE CARDS</p>
        <h2>Explore the <em>deck.</em></h2>
        <p>Choose a card to see its artwork and explore both meanings.</p>
      </div>
      <div className="library-filters">
        <label>Search cards<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try The Star or Cups" /></label>
        <label>Filter cards<select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="all">All cards</option>
          <option value="major">Major Arcana</option>
          <option value="Wands">Wands</option>
          <option value="Cups">Cups</option>
          <option value="Swords">Swords</option>
          <option value="Pentacles">Pentacles</option>
        </select></label>
      </div>
      <p className="library-count" aria-live="polite">{cards.length} {cards.length === 1 ? 'card' : 'cards'} found</p>
      {cards.length === 0 && <p className="library-empty">No cards found. Try a different search or filter.</p>}
      <ul className="library-grid" aria-label="Card library">
        {cards.map((card) => (
          <li key={card.id}>
            <details className="library-card">
              <summary>{card.name}</summary>
              <div className="library-card-content">
                <div className="card-face"><CardArtwork card={card} /></div>
                <div className="library-meanings">
                  <h3>Upright</h3><p>{card.upright}</p>
                  <h3>Reversed</h3><p>{card.reversed}</p>
                </div>
              </div>
            </details>
          </li>
        ))}
      </ul>
      <button className="secondary-button" onClick={onBack}>Back to welcome</button>
    </section>
  )
}

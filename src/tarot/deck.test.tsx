import { describe, expect, it } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { deck } from './deck'
import { CardArtwork } from './artwork'

describe('the reading deck', () => {
  it('contains the complete deck with unique names and usable interpretations', () => {
    expect(deck).toHaveLength(78)
    expect(new Set(deck.map((card) => card.id)).size).toBe(78)
    expect(new Set(deck.map((card) => card.name)).size).toBe(78)
    expect(deck.filter((card) => card.arcana === 'major')).toHaveLength(22)
    for (const suit of ['Wands', 'Cups', 'Swords', 'Pentacles']) {
      expect(deck.filter((card) => card.suit === suit)).toHaveLength(14)
    }
    for (const card of deck) {
      expect(card.upright.trim().length).toBeGreaterThan(15)
      expect(card.reversed.trim().length).toBeGreaterThan(15)
      expect(card.upright).not.toBe(card.reversed)
    }
  })

  it('renders a distinct original composition for every card', () => {
    const art = deck.map((card) =>
      renderToStaticMarkup(<CardArtwork card={card} />)
        .replace(/ aria-label="[^"]*"/, '')
        .replace(/<text\b[^>]*>.*?<\/text>/g, ''),
    )
    expect(new Set(art).size).toBe(78)
  })

  it('reflects the booklet’s less common reversed Major Arcana interpretations', () => {
    const meaning = (name: string) => deck.find((card) => card.name === name)!.reversed
    expect(meaning('The Empress')).toMatch(/clarity|truth/i)
    expect(meaning('The Hierophant')).toMatch(/harmony|agreement/i)
    expect(meaning('Wheel of Fortune')).toMatch(/abundance|excess/i)
    expect(meaning('The Star')).toMatch(/arrogance|powerless/i)
  })
})

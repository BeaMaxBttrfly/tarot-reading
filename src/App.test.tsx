// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import { ReadingResults } from './components/ReadingResults'
import { deck } from './tarot/deck'
import { initialReadingState } from './tarot/reading'
import { spreads } from './tarot/spreads'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('learning tarot', () => {
  it('opens the guide from the welcome screen and returns without starting a reading', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /learn tarot/i }))
    expect(screen.getByRole('heading', { name: /learn tarot/i })).toBeTruthy()
    expect(screen.getByRole('heading', { name: /major and minor arcana/i })).toBeTruthy()
    expect(within(screen.getByRole('list', { name: /card library/i })).getAllByRole('listitem')).toHaveLength(78)
    await user.click(screen.getAllByRole('button', { name: /back to welcome/i })[0])
    expect(screen.getByRole('button', { name: /begin your reading/i })).toBeTruthy()
    expect(document.activeElement).toBe(screen.getByRole('button', { name: /learn tarot/i }))
  })

  it('combines search and suit filters and explains when no cards match', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /learn tarot/i }))
    await user.selectOptions(screen.getByLabelText(/filter cards/i), 'Swords')
    await user.type(screen.getByRole('searchbox', { name: /search cards/i }), 'queen')
    const library = screen.getByRole('list', { name: /card library/i })
    expect(within(library).getAllByRole('listitem')).toHaveLength(1)
    expect(within(library).getByText('Queen of Swords')).toBeTruthy()
    await user.selectOptions(screen.getByLabelText(/filter cards/i), 'Cups')
    expect(within(library).getByText('Queen of Cups')).toBeTruthy()
    await user.type(screen.getByRole('searchbox', { name: /search cards/i }), ' xyz')
    expect(screen.getByText(/no cards found/i)).toBeTruthy()
  })

  it('reveals both meanings and artwork for a chosen card', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /learn tarot/i }))
    await user.type(screen.getByRole('searchbox', { name: /search cards/i }), 'the star')
    await user.click(screen.getByText('The Star'))
    const card = screen.getByText('The Star').closest('details')!
    expect(card.open).toBe(true)
    expect(within(card).getByRole('img', { name: /the star symbolic illustration/i })).toBeTruthy()
    expect(within(card).getByText(deck[17].upright)).toBeTruthy()
    expect(within(card).getByText(deck[17].reversed)).toBeTruthy()
  })
})

describe('a reading', () => {
  it('offers the article spreads in groups with both Celtic Cross versions', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    const quick = screen.getByRole('group', { name: /quick guidance/i })
    expect(within(quick).getByRole('radio', { name: /^one card/i })).toBeTruthy()
    expect(within(quick).getByRole('radio', { name: /yes or no/i })).toBeTruthy()
    const deeper = screen.getByRole('group', { name: /deeper readings/i })
    expect(within(deeper).getByRole('radio', { name: /celtic cross \(booklet\)/i })).toBeTruthy()
    expect(within(deeper).getByRole('radio', { name: /celtic cross \(article\)/i })).toBeTruthy()
    expect(screen.getAllByRole('radio')).toHaveLength(13)
  })

  it('draws the article Celtic Cross without requiring a significator or ritual', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    await user.click(screen.getByRole('radio', { name: /celtic cross \(booklet\)/i }))
    await user.selectOptions(screen.getByLabelText(/which way does it face/i), 'left')
    await user.click(screen.getByRole('radio', { name: /celtic cross \(article\)/i }))
    expect(screen.queryByLabelText(/choose a significator/i)).toBeNull()
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    await user.click(screen.getByRole('button', { name: /choose my own cards/i }))
    for (let i = 0; i < 10; i++) await user.click(screen.getByRole('button', { name: 'Choose card 1' }))
    await user.click(screen.getByRole('button', { name: /reveal/i }))
    const layout = screen.getByRole('group', { name: /celtic cross layout/i })
    expect(layout.classList.contains('facing-right')).toBe(true)
    expect(within(layout).getByLabelText(/the foundation/i)).toBeTruthy()
    expect(within(layout).queryByLabelText(/significator:/i)).toBeNull()
    expect(screen.getByRole('heading', { name: 'The foundation' })).toBeTruthy()
  })

  it.each([
    ['pentagram', 'Pentagram layout', 6],
    ['horseshoe', 'Horseshoe layout', 7],
    ['year-wheel', 'Wheel of the year layout', 12],
  ] as const)('shows all drawn cards in the %s layout', (spreadId, layoutName, count) => {
    const state = {
      ...initialReadingState(),
      stage: 'results' as const,
      spreadId,
      drawn: spreads[spreadId].positions.map((position, index) => ({
        card: deck[index], position, orientation: 'upright' as const,
      })),
    }
    render(<ReadingResults state={state} onReset={() => {}} onBack={() => {}} />)
    expect(within(screen.getByRole('group', { name: layoutName })).getAllByRole('img')).toHaveLength(count)
  })

  it('connects the five pentagram points with a decorative star', () => {
    const state = {
      ...initialReadingState(),
      stage: 'results' as const,
      spreadId: 'pentagram' as const,
      drawn: spreads.pentagram.positions.map((position, index) => ({
        card: deck[index], position, orientation: 'upright' as const,
      })),
    }
    render(<ReadingResults state={state} onReset={() => {}} onBack={() => {}} />)
    const star = screen.getByRole('group', { name: 'Pentagram layout' }).querySelector('svg.pentagram-lines')
    expect(star?.getAttribute('aria-hidden')).toBe('true')
    expect(star?.querySelector('path')).toBeTruthy()
  })

  it.each([
    ['The Sun', 'upright', 'Leans yes'],
    ['The Tower', 'upright', 'Leans no'],
    ['The Sun', 'reversed', 'Not clear just yet'],
  ] as const)('shows a qualified yes/no lean for %s (%s)', (name, orientation, lean) => {
    const card = deck.find((item) => item.name === name)!
    const state = {
      ...initialReadingState(),
      stage: 'results' as const,
      spreadId: 'yes-no' as const,
      drawn: [{ card, position: spreads['yes-no'].positions[0], orientation }],
    }
    render(<ReadingResults state={state} onReset={() => {}} onBack={() => {}} />)
    expect(screen.getByText(lean)).toBeTruthy()
    expect(screen.getByText(card[orientation])).toBeTruthy()
  })

  it('gives every card a yes/no lean in both orientations', () => {
    for (const card of deck) {
      for (const orientation of ['upright', 'reversed'] as const) {
        const state = {
          ...initialReadingState(),
          stage: 'results' as const,
          spreadId: 'yes-no' as const,
          drawn: [{ card, position: spreads['yes-no'].positions[0], orientation }],
        }
        render(<ReadingResults state={state} onReset={() => {}} onBack={() => {}} />)
        expect(screen.getByText(/^(Leans yes|Leans no|Not clear just yet)$/)).toBeTruthy()
        cleanup()
      }
    }
  })

  it.each(['upright', 'reversed'] as const)('shows a %s crossing card independently of its sideways placement', (orientation) => {
    const state = {
      ...initialReadingState(),
      stage: 'results' as const,
      spreadId: 'celtic-cross' as const,
      significator: deck[0],
      drawn: [{ card: deck[1], position: spreads['celtic-cross'].positions[1], orientation }],
    }
    render(<ReadingResults state={state} onReset={() => {}} onBack={() => {}} />)
    const layout = screen.getByRole('group', { name: 'Celtic Cross layout' })
    const crossing = within(layout).getByLabelText(`The crossing: The Magician, ${orientation}`)
    expect(crossing.classList.contains('cross-obstacle')).toBe(true)
    expect(crossing.classList.contains(orientation)).toBe(true)
  })

  it('keeps keyboard focus on the deck after selecting a face-down card', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    await user.click(screen.getByRole('button', { name: /choose my own cards/i }))
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Choose card 1' }))
    await user.keyboard('{Enter}')
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Choose card 1' }))
    await user.keyboard('{Enter}')
    expect(screen.getByText('Choose card 3 of 3')).toBeTruthy()
  })

  it('lets a reader choose three cards and start over', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    expect(document.activeElement).toBe(screen.getByRole('main'))
    await user.click(screen.getByRole('button', { name: /choose my own cards/i }))
    for (let i = 1; i <= 3; i++) {
      expect(screen.getByText(`Choose card ${i} of 3`)).toBeTruthy()
      await user.click(screen.getByRole('button', { name: 'Choose card 1' }))
    }
    await user.click(screen.getByRole('button', { name: /reveal/i }))
    expect(screen.getByRole('heading', { name: /your reading/i })).toBeTruthy()
    expect(screen.getAllByText('Upright')).toHaveLength(3)
    expect(screen.getByText('Past')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: /start a new reading/i }))
    expect((screen.getByRole('checkbox', { name: /reversed/i }) as HTMLInputElement).checked).toBe(false)
  })

  it('guides a Celtic Cross ritual and draws ten cards without the significator', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    await user.click(screen.getByRole('radio', { name: /celtic cross \(booklet\)/i }))
    await user.selectOptions(screen.getByLabelText(/choose a significator/i), 'major-0')
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    for (let i = 0; i < 6; i++) {
      await user.click(screen.getByRole('button', { name: /shuffle the deck/i }))
      await user.click(screen.getByRole('button', { name: /cut the deck/i }))
    }
    await user.click(screen.getByRole('button', { name: /choose my own cards/i }))
    for (let i = 0; i < 10; i++) await user.click(screen.getByRole('button', { name: 'Choose card 1' }))
    await user.click(screen.getByRole('button', { name: /reveal/i }))
    const results = screen.getByRole('region', { name: /your reading/i })
    expect(within(results).getAllByText('Upright')).toHaveLength(10)
    expect(within(results).getByText('The crossing')).toBeTruthy()
    expect(within(results).getAllByText('The Fool').length).toBeGreaterThan(0)
    const layout = within(results).getByRole('group', { name: 'Celtic Cross layout' })
    expect(within(layout).getByLabelText(/significator: the fool/i)).toBeTruthy()
    expect(within(layout).getByLabelText(/the crossing/i)).toBeTruthy()
  })

  it.each([
    ['one card', 1],
    ['past, present, future', 3],
    ['wheel of the year ahead', 12],
  ] as const)('automatically selects distinct cards for %s without revealing them', async (spread, count) => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    await user.click(screen.getByRole('radio', { name: new RegExp(`^${spread}`, 'i') }))
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    expect(screen.getByRole('button', { name: /choose my own cards/i })).toBeTruthy()
    expect(screen.queryByRole('group', { name: /face-down deck/i })).toBeNull()
    vi.spyOn(Math, 'random').mockReturnValue(0)
    await user.click(screen.getByRole('button', { name: /choose for me/i }))
    expect(screen.queryByRole('region', { name: /your reading/i })).toBeNull()
    await user.click(screen.getByRole('button', { name: /reveal my reading/i }))
    const cards = within(screen.getByRole('region', { name: /your reading/i })).getAllByRole('article')
    expect(cards).toHaveLength(count)
    expect(new Set(cards.map((card) => within(card).getByRole('heading', { level: 3 }).textContent)).size).toBe(count)
    expect(screen.getAllByText('Upright')).toHaveLength(count)
  })

  it('respects reversed cards when selecting automatically', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    await user.click(screen.getByRole('checkbox', { name: /reversed/i }))
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    vi.spyOn(Math, 'random').mockReturnValue(0)
    await user.click(screen.getByRole('button', { name: /choose for me/i }))
    await user.click(screen.getByRole('button', { name: /reveal my reading/i }))
    expect(screen.getAllByText('Reversed')).toHaveLength(3)
  })

  it('uses the random selection rather than always taking the first card', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    await user.click(screen.getByRole('radio', { name: /^one card/i }))
    vi.spyOn(Math, 'random').mockReturnValue(0.999)
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    await user.click(screen.getByRole('button', { name: /choose for me/i }))
    await user.click(screen.getByRole('button', { name: /reveal my reading/i }))
    expect(within(screen.getByRole('article')).getByRole('heading', { name: 'King of Pentacles' })).toBeTruthy()
    await user.click(screen.getByRole('button', { name: /start a new reading/i }))
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    expect(screen.getByRole('button', { name: /choose for me/i })).toBeTruthy()
  })

  it('automatically selects the booklet Celtic Cross after its ritual without drawing its significator', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    await user.click(screen.getByRole('radio', { name: /celtic cross \(booklet\)/i }))
    await user.selectOptions(screen.getByLabelText(/choose a significator/i), 'major-0')
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    expect(screen.queryByRole('button', { name: /choose for me/i })).toBeNull()
    await user.click(screen.getByRole('button', { name: /complete the ritual automatically/i }))
    await user.click(screen.getByRole('button', { name: /choose for me/i }))
    await user.click(screen.getByRole('button', { name: /reveal my reading/i }))
    const results = screen.getByRole('region', { name: /your reading/i })
    const cards = within(results).getAllByRole('article')
    const names = cards.map((card) => within(card).getByRole('heading', { level: 3 }).textContent)
    expect(cards).toHaveLength(10)
    expect(new Set(names).size).toBe(10)
    expect(names).not.toContain('The Fool')
    expect(within(results).getByLabelText(/significator: the fool/i)).toBeTruthy()
  })

  it('returns to welcome and restores the setup choices', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    await user.click(screen.getByRole('radio', { name: /celtic cross \(booklet\)/i }))
    await user.click(screen.getByRole('checkbox', { name: /reversed/i }))
    await user.selectOptions(screen.getByLabelText(/choose a significator/i), 'major-0')
    await user.selectOptions(screen.getByLabelText(/which way does it face/i), 'left')
    await user.click(screen.getByRole('button', { name: /back to welcome/i }))
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    expect((screen.getByRole('radio', { name: /celtic cross \(booklet\)/i }) as HTMLInputElement).checked).toBe(true)
    expect((screen.getByRole('checkbox', { name: /reversed/i }) as HTMLInputElement).checked).toBe(true)
    expect((screen.getByLabelText(/choose a significator/i) as HTMLSelectElement).value).toBe('major-0')
    expect((screen.getByLabelText(/which way does it face/i) as HTMLSelectElement).value).toBe('left')
  })

  it('returns from the drawing choice to setup and keeps the selected options', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    await user.click(screen.getByRole('radio', { name: /^one card/i }))
    await user.click(screen.getByRole('checkbox', { name: /reversed/i }))
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    await user.click(screen.getByRole('button', { name: /back to.*setup/i }))
    expect((screen.getByRole('radio', { name: /^one card/i }) as HTMLInputElement).checked).toBe(true)
    expect((screen.getByRole('checkbox', { name: /reversed/i }) as HTMLInputElement).checked).toBe(true)
  })

  it('clears partial manual draws when returning to the drawing choice', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    await user.click(screen.getByRole('button', { name: /choose my own cards/i }))
    await user.click(screen.getByRole('button', { name: 'Choose card 1' }))
    expect(screen.getByText('Choose card 2 of 3')).toBeTruthy()
    await user.click(screen.getByRole('button', { name: /back to.*drawing choice/i }))
    expect(document.activeElement).toBe(screen.getByRole('button', { name: /choose my own cards/i }))
    await user.click(screen.getByRole('button', { name: /choose my own cards/i }))
    expect(screen.getByText('Choose card 1 of 3')).toBeTruthy()
    expect(within(screen.getByRole('group', { name: /face-down deck/i })).getAllByRole('button')).toHaveLength(78)
  })

  it('returns from results to the same ready reading, then allows a fresh drawing choice', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    await user.click(screen.getByRole('button', { name: /choose for me/i }))
    await user.click(screen.getByRole('button', { name: /reveal my reading/i }))
    const readCards = () => within(screen.getByRole('region', { name: /your reading/i }))
      .getAllByRole('article').map((card) => ({
        name: within(card).getByRole('heading', { level: 3 }).textContent,
        orientation: within(card).getByText(/^(upright|reversed)$/i).textContent,
      }))
    const cards = readCards()
    await user.click(screen.getByRole('button', { name: /back to.*cards/i }))
    await user.click(screen.getByRole('button', { name: /reveal my reading/i }))
    expect(readCards()).toEqual(cards)
    await user.click(screen.getByRole('button', { name: /back to.*cards/i }))
    await user.click(screen.getByRole('button', { name: /back to.*drawing choice/i }))
    await user.click(screen.getByRole('button', { name: /choose my own cards/i }))
    expect(screen.getByText('Choose card 1 of 3')).toBeTruthy()
    expect(within(screen.getByRole('group', { name: /face-down deck/i })).getAllByRole('button')).toHaveLength(78)
  })

  it('restarts the booklet ritual on back and preserves its setup choices', async () => {
    const user = userEvent.setup()
    render(<App />)
    await user.click(screen.getByRole('button', { name: /begin your reading/i }))
    await user.click(screen.getByRole('radio', { name: /celtic cross \(booklet\)/i }))
    await user.selectOptions(screen.getByLabelText(/choose a significator/i), 'major-0')
    await user.selectOptions(screen.getByLabelText(/which way does it face/i), 'left')
    await user.click(screen.getByRole('checkbox', { name: /reversed/i }))
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    await user.click(screen.getByRole('button', { name: /complete the ritual automatically/i }))
    await user.click(screen.getByRole('button', { name: /choose for me/i }))
    await user.click(screen.getByRole('button', { name: /back to.*drawing choice/i }))
    await user.click(screen.getByRole('button', { name: /choose my own cards/i }))
    expect(within(screen.getByRole('group', { name: /face-down deck/i })).getAllByRole('button')).toHaveLength(77)
    await user.click(screen.getByRole('button', { name: /back to.*drawing choice/i }))
    await user.click(screen.getByRole('button', { name: /back to.*ritual/i }))
    expect(screen.getByRole('button', { name: /shuffle the deck/i })).toBeTruthy()
    expect(screen.getByText(/reader.*round 1 of 3/i)).toBeTruthy()
    await user.click(screen.getByRole('button', { name: /back to.*setup/i }))
    expect((screen.getByLabelText(/choose a significator/i) as HTMLSelectElement).value).toBe('major-0')
    expect((screen.getByLabelText(/which way does it face/i) as HTMLSelectElement).value).toBe('left')
    expect((screen.getByRole('checkbox', { name: /reversed/i }) as HTMLInputElement).checked).toBe(true)
    await user.selectOptions(screen.getByLabelText(/choose a significator/i), 'major-1')
    await user.click(screen.getByRole('button', { name: /begin drawing/i }))
    await user.click(screen.getByRole('button', { name: /complete the ritual automatically/i }))
    await user.click(screen.getByRole('button', { name: /choose for me/i }))
    await user.click(screen.getByRole('button', { name: /reveal my reading/i }))
    const results = screen.getByRole('region', { name: /your reading/i })
    expect(within(results).getByLabelText(/significator: the magician/i)).toBeTruthy()
    expect(within(results).getAllByRole('article').map((card) => within(card).getByRole('heading', { level: 3 }).textContent)).not.toContain('The Magician')
  })
})

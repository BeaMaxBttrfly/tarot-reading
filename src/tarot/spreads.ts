export type SpreadId =
  | 'one-card' | 'yes-no' | 'past-present-future' | 'situation-action-outcome'
  | 'mind-body-spirit' | 'relationship' | 'new-moon' | 'samhain'
  | 'pentagram' | 'horseshoe' | 'celtic-cross' | 'celtic-cross-article' | 'year-wheel'
export type Position = { id: string; label: string; framing: string }
export const spreadGroups = ['Quick guidance', 'Heart and spirit', 'Moon and seasons', 'Deeper readings'] as const
export type SpreadDefinition = { name: string; description: string; group: typeof spreadGroups[number]; positions: readonly Position[] }

export const spreads: Record<SpreadId, SpreadDefinition> = {
  'one-card': {
    name: 'One card',
    description: 'A little guidance for your day or whatever is on your mind.',
    group: 'Quick guidance',
    positions: [
      { id: 'guidance', label: 'Guidance', framing: 'What might be helpful to keep in mind right now?' },
    ],
  },
  'yes-no': {
    name: 'Yes or no',
    description: 'Explore a question with one card and a gentle indication of where it leans.',
    group: 'Quick guidance',
    positions: [
      { id: 'answer', label: 'The answer', framing: 'Think about how this card speaks to your question and why.' },
    ],
  },
  'past-present-future': {
    name: 'Past, present, future',
    description: 'Take a look at what brought you here, where you are now, and what might be ahead.',
    group: 'Quick guidance',
    positions: [
      { id: 'past', label: 'Past', framing: 'Think about the experiences that brought you to this moment.' },
      { id: 'present', label: 'Present', framing: 'What’s surrounding you and influencing things right now?' },
      { id: 'future', label: 'Future', framing: 'Have a think about what might be taking shape ahead.' },
    ],
  },
  'situation-action-outcome': {
    name: 'Situation, action, outcome',
    description: 'Explore your question, what you could do, and a possible way forward.',
    group: 'Quick guidance',
    positions: [
      { id: 'situation', label: 'Situation', framing: 'Think about what’s at the heart of your question.' },
      { id: 'action', label: 'Action', framing: 'What approach or action could you take?' },
      { id: 'outcome', label: 'Outcome', framing: 'Consider where that approach might lead, rather than a fixed prediction.' },
    ],
  },
  'mind-body-spirit': {
    name: 'Mind, body, spirit',
    description: 'Take a little time to check in with different parts of yourself.',
    group: 'Heart and spirit',
    positions: [
      { id: 'mind', label: 'Mind', framing: 'What thoughts and patterns have been on your mind?' },
      { id: 'body', label: 'Body', framing: 'Check in with your body, your everyday life and the world around you.' },
      { id: 'spirit', label: 'Spirit', framing: 'Think about your inner life and what gives it meaning.' },
    ],
  },
  relationship: {
    name: 'You, them and the relationship',
    description: 'Explore a connection with a partner, friend or family member.',
    group: 'Heart and spirit',
    positions: [
      { id: 'you', label: 'You', framing: 'Consider your feelings, needs and what you bring to this connection.' },
      { id: 'them', label: 'Them', framing: 'How do you experience the energy the other person brings?' },
      { id: 'relationship', label: 'The relationship', framing: 'Reflect on the bond between you, its strengths and where it could grow.' },
    ],
  },
  'new-moon': {
    name: 'New Moon intentions',
    description: 'Make space for what you would like to begin this lunar cycle.',
    group: 'Moon and seasons',
    positions: [
      { id: 'new-moon', label: 'The New Moon', framing: 'What might be ready for a fresh start this cycle?' },
      { id: 'release', label: 'Release', framing: 'What could you let go of to make room for something new?' },
      { id: 'intention', label: 'Intention', framing: 'Where would you like to focus your intention?' },
      { id: 'support', label: 'Support', framing: 'Think about the strengths and people who can support you.' },
      { id: 'harvest', label: 'Full Moon harvest', framing: 'What might blossom by the Full Moon if you nurture it?' },
    ],
  },
  samhain: {
    name: 'Samhain ancestor spread',
    description: 'Reflect on your roots, inherited wisdom and the year ahead.',
    group: 'Moon and seasons',
    positions: [
      { id: 'veil', label: 'The veil', framing: 'What feels as though it is becoming clearer at this time of year?' },
      { id: 'gift', label: 'Ancestral gift', framing: 'Consider a strength, talent or piece of wisdom passed down to you.' },
      { id: 'lesson', label: 'Ancestral lesson', framing: 'Is there a family pattern you feel ready to heal or release?' },
      { id: 'message', label: 'Ancestral message', framing: 'Reflect on guidance you associate with your ancestors or loved ones who have died.' },
      { id: 'new-year', label: 'The new year', framing: 'What would you like to carry into the witches’ new year at Samhain?' },
    ],
  },
  pentagram: {
    name: 'Pentagram',
    description: 'Explore a question through the five elements and a central card.',
    group: 'Deeper readings',
    positions: [
      { id: 'significator', label: 'The significator', framing: 'The central card represents the issue or important factor at hand.' },
      { id: 'earth', label: 'Earth', framing: 'What helps you feel grounded, steady and practical?' },
      { id: 'air', label: 'Air', framing: 'Consider the thoughts, words and outside influences around you.' },
      { id: 'fire', label: 'Fire', framing: 'What might need to be cleared away to make space for change and passion?' },
      { id: 'water', label: 'Water', framing: 'What are your emotions and intuition bringing to your attention?' },
      { id: 'spirit', label: 'Spirit', framing: 'Take a step back and consider the bigger picture as a whole.' },
    ],
  },
  horseshoe: {
    name: 'Horseshoe',
    description: 'Look at a situation from several angles and consider your next steps.',
    group: 'Deeper readings',
    positions: [
      { id: 'past', label: 'The past', framing: 'What past influences helped shape this situation?' },
      { id: 'present', label: 'The present', framing: 'Consider where things stand right now.' },
      { id: 'hidden', label: 'Hidden influences', framing: 'What might be happening beneath the surface?' },
      { id: 'you', label: 'You', framing: 'Think about your own attitude and place in the situation.' },
      { id: 'others', label: 'Attitudes of others', framing: 'How do you experience other people’s views of the situation?' },
      { id: 'action', label: 'What to do', framing: 'What action could you take in response?' },
      { id: 'outcome', label: 'The likely outcome', framing: 'Consider where following this guidance might lead.' },
    ],
  },
  'celtic-cross': {
    name: 'The Celtic Cross (booklet)',
    description: 'Take a deeper look at your question with the booklet’s ten-card layout.',
    group: 'Deeper readings',
    positions: [
      { id: 'influence', label: 'The present influence', framing: 'Look at the general influence surrounding your question.' },
      { id: 'obstacle', label: 'The crossing', framing: 'This represents an obstacle, even if the card might be favourable elsewhere.' },
      { id: 'ideal', label: 'What crowns you', framing: 'Think about an ideal or the best that might be achieved.' },
      { id: 'foundation', label: 'What lies beneath', framing: 'What do you already have to work with?' },
      { id: 'behind', label: 'What is behind', framing: 'This is an influence that’s passing away, perhaps from the past.' },
      { id: 'before', label: 'What is before', framing: 'This is an influence that’s starting to come into play.' },
      { id: 'attitude', label: 'Your attitude', framing: 'Think about your own relationship to the situation.' },
      { id: 'environment', label: 'Your environment', framing: 'Consider the people and circumstances around the situation.' },
      { id: 'hopes-fears', label: 'Hopes and fears', framing: 'What hopes and fears are tied to your question?' },
      { id: 'outcome', label: 'What may come', framing: 'Take this possibility in alongside the whole reading.' },
    ],
  },
  'celtic-cross-article': {
    name: 'The Celtic Cross (article)',
    description: 'Explore the article’s ten-card variation, drawn without a separate significator.',
    group: 'Deeper readings',
    positions: [
      { id: 'influence', label: 'The heart of the matter', framing: 'Consider the situation as it stands.' },
      { id: 'obstacle', label: 'The challenge', framing: 'What obstacle or tension is crossing the situation?' },
      { id: 'foundation', label: 'The foundation', framing: 'Look at the roots of the situation and what lies beneath.' },
      { id: 'behind', label: 'The recent past', framing: 'Consider an influence that is passing away.' },
      { id: 'ideal', label: 'The crown', framing: 'Think about your goal, ideal or best possible outcome.' },
      { id: 'before', label: 'The near future', framing: 'What influence might be coming into play soon?' },
      { id: 'attitude', label: 'Yourself', framing: 'Consider your attitude and how you see yourself in this.' },
      { id: 'environment', label: 'Your environment', framing: 'Think about other people and influences around you.' },
      { id: 'hopes-fears', label: 'Hopes and fears', framing: 'What hopes or fears are connected to your question?' },
      { id: 'outcome', label: 'The outcome', framing: 'Consider where things might be heading alongside the whole reading.' },
    ],
  },
  'year-wheel': {
    name: 'Wheel of the year ahead',
    description: 'Take a reflective look at each of the next twelve months.',
    group: 'Deeper readings',
    positions: Array.from({ length: 12 }, (_, index) => ({
      id: `month-${index + 1}`,
      label: index === 0 ? 'This month' : index === 1 ? 'Next month' : `Month ${index + 1}`,
      framing: 'Consider the themes and energy this month might bring.',
    })),
  },
}

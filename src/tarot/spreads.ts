export type SpreadId = 'past-present-future' | 'situation-action-outcome' | 'mind-body-spirit' | 'celtic-cross'
export type Position = { id: string; label: string; framing: string }
export type SpreadDefinition = { name: string; description: string; positions: readonly Position[] }

export const spreads: Record<SpreadId, SpreadDefinition> = {
  'past-present-future': {
    name: 'Past, present, future',
    description: 'Take a look at what brought you here, where you are now, and what might be ahead.',
    positions: [
      { id: 'past', label: 'Past', framing: 'Think about the experiences that brought you to this moment.' },
      { id: 'present', label: 'Present', framing: 'What’s surrounding you and influencing things right now?' },
      { id: 'future', label: 'Future', framing: 'Have a think about what might be taking shape ahead.' },
    ],
  },
  'situation-action-outcome': {
    name: 'Situation, action, outcome',
    description: 'Explore your question, what you could do, and a possible way forward.',
    positions: [
      { id: 'situation', label: 'Situation', framing: 'Think about what’s at the heart of your question.' },
      { id: 'action', label: 'Action', framing: 'What approach or action could you take?' },
      { id: 'outcome', label: 'Outcome', framing: 'Consider where things might lead, rather than a fixed prediction.' },
    ],
  },
  'mind-body-spirit': {
    name: 'Mind, body, spirit',
    description: 'Take a little time to check in with different parts of yourself.',
    positions: [
      { id: 'mind', label: 'Mind', framing: 'What thoughts and patterns have been on your mind?' },
      { id: 'body', label: 'Body', framing: 'Check in with how your body feels and what it needs.' },
      { id: 'spirit', label: 'Spirit', framing: 'Think about your inner life and what gives it meaning.' },
    ],
  },
  'celtic-cross': {
    name: 'The Celtic Cross',
    description: 'Take a deeper look at your question with the booklet’s ten-card layout.',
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
}

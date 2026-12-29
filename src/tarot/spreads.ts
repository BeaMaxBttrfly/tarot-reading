export type SpreadId = 'past-present-future' | 'situation-action-outcome' | 'mind-body-spirit' | 'celtic-cross'
export type Position = { id: string; label: string; framing: string }
export type SpreadDefinition = { name: string; description: string; positions: readonly Position[] }

export const spreads: Record<SpreadId, SpreadDefinition> = {
  'past-present-future': {
    name: 'Past, present, future',
    description: 'Trace the path that brought you here and where it may lead.',
    positions: [
      { id: 'past', label: 'Past', framing: 'Consider the experiences that brought you to this moment.' },
      { id: 'present', label: 'Present', framing: 'Notice the influences surrounding you right now.' },
      { id: 'future', label: 'Future', framing: 'Reflect on what may be emerging ahead.' },
    ],
  },
  'situation-action-outcome': {
    name: 'Situation, action, outcome',
    description: 'Find perspective on a question and a possible way forward.',
    positions: [
      { id: 'situation', label: 'Situation', framing: 'Consider the circumstances at the heart of your question.' },
      { id: 'action', label: 'Action', framing: 'Reflect on an approach or action available to you.' },
      { id: 'outcome', label: 'Outcome', framing: 'Consider a possible direction, not a fixed prediction.' },
    ],
  },
  'mind-body-spirit': {
    name: 'Mind, body, spirit',
    description: 'Turn inward and listen to different parts of yourself.',
    positions: [
      { id: 'mind', label: 'Mind', framing: 'Reflect on your thoughts and mental patterns.' },
      { id: 'body', label: 'Body', framing: 'Notice your physical experience and needs.' },
      { id: 'spirit', label: 'Spirit', framing: 'Consider your inner life and sense of meaning.' },
    ],
  },
  'celtic-cross': {
    name: 'The Celtic Cross',
    description: 'Explore a question in depth with the booklet’s ten-card layout.',
    positions: [
      { id: 'influence', label: 'The present influence', framing: 'The general influence surrounding the question.' },
      { id: 'obstacle', label: 'The crossing', framing: 'An obstacle, even if the card is favorable in another context.' },
      { id: 'ideal', label: 'What crowns you', framing: 'An ideal or the best that might be attained.' },
      { id: 'foundation', label: 'What lies beneath', framing: 'What is already available to work with.' },
      { id: 'behind', label: 'What is behind', framing: 'An influence passing away, possibly from the past.' },
      { id: 'before', label: 'What is before', framing: 'An influence coming into action.' },
      { id: 'attitude', label: 'Your attitude', framing: 'Your relationship to the matter.' },
      { id: 'environment', label: 'Your environment', framing: 'The people and circumstances around the matter.' },
      { id: 'hopes-fears', label: 'Hopes and fears', framing: 'The hopes and fears connected with the question.' },
      { id: 'outcome', label: 'What may come', framing: 'Consider this possibility alongside the entire reading.' },
    ],
  },
}

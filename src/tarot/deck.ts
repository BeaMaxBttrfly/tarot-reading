export type Suit = 'Wands' | 'Cups' | 'Swords' | 'Pentacles'
export type Card = {
  id: string
  name: string
  arcana: 'major' | 'minor'
  suit?: Suit
  rank?: number
  upright: string
  reversed: string
}

type Meaning = readonly [name: string, upright: string, reversed: string]

const major: readonly Meaning[] = [
  ['The Fool', 'An unguarded leap may reveal both possibility and folly.', 'Pause before carelessness or inattention steers your next step.'],
  ['The Magician', 'Skill and resourcefulness can turn intention into action.', 'Question appearances and notice where ability is being misdirected.'],
  ['The High Priestess', 'Attend to intuition, mystery, and what remains unspoken.', 'Hidden motives or surface knowledge may obscure a deeper truth.'],
  ['The Empress', 'Creativity, abundance, and nurturing invite growth.', 'Clarity may emerge from confusion, though indecision can remain.'],
  ['The Emperor', 'Structure and considered authority can provide stability.', 'Compassion may help, while immaturity or obstruction complicates matters.'],
  ['The Hierophant', 'Tradition, teaching, and shared values offer guidance.', 'Harmony and understanding are possible, though excessive kindness may weaken resolve.'],
  ['The Lovers', 'Connection and attraction can help overcome a trial.', 'A flawed plan or disappointment calls for careful reflection.'],
  ['The Chariot', 'Determination and discipline can carry an undertaking forward.', 'Disagreement or defeat may interrupt forward movement.'],
  ['Strength', 'Courage and patient compassion can meet a difficult moment.', 'Self-doubt or unchecked force may undermine your confidence.'],
  ['The Hermit', 'Prudence is valuable when appearances or intentions may deceive.', 'Concealment or excessive caution may prevent needed perspective.'],
  ['Wheel of Fortune', 'A turn of events brings change and new possibilities.', 'Abundance may arrive in excess; consider what is truly needed.'],
  ['Justice', 'Fairness, accountability, and clear judgment matter now.', 'Bias or an unresolved imbalance calls for examination.'],
  ['The Hanged Man', 'A pause or sacrifice may open a different perspective.', 'Self-interest or the pressure of the crowd may shape your view.'],
  ['Death', 'An ending makes space for transition and renewal.', 'Change may be delayed or difficult to accept.'],
  ['Temperance', 'Balance and thoughtful combination invite moderation.', 'Conflicting priorities or excess may disturb your equilibrium.'],
  ['The Devil', 'Powerful attachments or pressures ask to be recognized.', 'Weakness or a limited view may keep an unhelpful pattern in place.'],
  ['The Tower', 'Disruption exposes a foundation that can no longer hold.', 'Oppression or a smaller upheaval may reveal mounting strain.'],
  ['The Star', 'After difficulty, hope may coexist with a sense of loss.', 'Arrogance or a sense of powerlessness may cloud perspective.'],
  ['The Moon', 'Uncertainty and shifting appearances call for careful attention.', 'A hidden confusion may be easing, though uncertainty remains.'],
  ['The Sun', 'Clarity, vitality, and shared happiness illuminate the way.', 'A positive outcome may be delayed or temporarily clouded.'],
  ['Judgement', 'An awakening invites honest assessment and a fresh beginning.', 'Hesitation or self-doubt may delay a necessary reckoning.'],
  ['The World', 'A cycle reaches fulfillment and opens onto a wider journey.', 'Stagnation or an unfinished cycle may hold completion at bay.'],
]

const ranks = ['Ace', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Page', 'Knight', 'Queen', 'King'] as const

const meanings: Record<Suit, readonly (readonly [string, string])[]> = {
  Wands: [
    ['A new undertaking or creative opportunity begins to take shape.', 'A promising beginning may be delayed or lose direction.'],
    ['Consider the possibilities and responsibilities that come with influence.', 'Unexpected news or unease may unsettle your plans.'],
    ['Cooperation and foresight support the work already underway.', 'Difficulties may ease, though effort is still needed.'],
    ['A moment of harmony and celebration offers a welcome foundation.', 'Prosperity is possible even if its arrival feels uneven.'],
    ['Competition and lively challenges test your ambition.', 'Disputes or complications may obscure a fair contest.'],
    ['Recognition or encouraging news follows sustained effort.', 'Anxiety about opposition may cloud a hard-won success.'],
    ['Stand your ground when a challenge tests your convictions.', 'Hesitation or uncertainty may make resistance harder.'],
    ['Events move quickly; notice where your energy is directed.', 'Jealousy or arguments may disrupt forward movement.'],
    ['Resilience and preparation help you meet the remaining challenge.', 'Obstacles or delays may test your reserves.'],
    ['A heavy responsibility asks to be carried with care.', 'Burden, intrigue, or conflicting demands require scrutiny.'],
    ['An energetic messenger brings fresh interest or news.', 'Indecision or unwelcome news may interrupt a beginning.'],
    ['Movement and departure bring an energetic change of scene.', 'Impatience or conflict may unsettle a transition.'],
    ['Warmth and confidence support a generous, practical approach.', 'Jealousy or resistance may complicate a relationship.'],
    ['Mature energy and conscientious leadership support the work.', 'Severity or inflexibility may temper otherwise good intentions.'],
  ],
  Cups: [
    ['A new emotional opening invites receptivity and connection.', 'An uncertain emotional beginning may need more clarity.'],
    ['Mutual understanding or partnership creates a meaningful bond.', 'Misunderstanding or imbalance may strain a connection.'],
    ['Friendship and shared celebration offer comfort and abundance.', 'A matter may reach its conclusion swiftly and decisively.'],
    ['Discontent invites reflection on what is being overlooked.', 'A new connection or possibility can shift a stale perspective.'],
    ['Loss deserves acknowledgment, even as something remains.', 'An unexpected return or renewed connection may offer comfort.'],
    ['Memories and kindness from the past shape the present.', 'Attention turns toward what is coming rather than what has passed.'],
    ['Many enticing possibilities call for discernment and imagination.', 'A clear intention helps bring scattered wishes into focus.'],
    ['A difficult departure may lead toward a more meaningful search.', 'A renewed interest in pleasure or celebration may draw you back.'],
    ['Contentment and fulfilled wishes invite gratitude.', 'Imperfection or misplaced confidence may complicate satisfaction.'],
    ['Emotional harmony and a sense of belonging are within view.', 'Conflict or changing loyalties may disturb a peaceful home.'],
    ['A sensitive message or creative invitation deserves attention.', 'A distraction or unhelpful inclination may cloud the message.'],
    ['An invitation or approach offers a chance for connection.', 'Deception or an unreliable proposal calls for care.'],
    ['Compassion and imagination offer a thoughtful way to listen.', 'Unreliable impressions or doubt may obscure good judgment.'],
    ['Measured kindness and creative intelligence guide a response.', 'Double-dealing or unfairness may undermine trust.'],
  ],
  Swords: [
    ['A clear idea or decisive force can cut through confusion.', 'Force without care can become destructive or excessive.'],
    ['A difficult balance calls for calm and deliberate judgment.', 'Conflicting loyalties or deception may disturb the balance.'],
    ['Sorrow or separation asks for honest acknowledgment.', 'Confusion or lingering hurt may complicate recovery.'],
    ['Rest and quiet reflection provide space to recover.', 'A careful return to action may follow a period of rest.'],
    ['Conflict may bring loss, dishonor, or a painful setback.', 'Loss or a solemn ending calls for acknowledgment.'],
    ['A journey or transition opens a possible route forward.', 'A disclosure or proposal may bring a matter into the open.'],
    ['A strategic approach requires care and awareness of its effects.', 'Good counsel or a change of approach can clarify a problem.'],
    ['A sense of restriction may make the available choices hard to see.', 'Unexpected difficulty or hesitation may prolong a constraint.'],
    ['Worry and grief deserve attention rather than isolation.', 'Doubt or shame may make it difficult to seek support.'],
    ['A painful ending marks the close of a difficult cycle.', 'A temporary improvement may provide relief from strain.'],
    ['Alertness and curiosity help uncover what is happening.', 'An unexpected difficulty may challenge your vigilance.'],
    ['Swift determination can cut through a demanding situation.', 'Impulsiveness or conflict may misdirect that energy.'],
    ['Clear perception and independence support honest judgment.', 'Bitterness or narrow judgment may deepen a separation.'],
    ['Reason and authority can bring order to a difficult matter.', 'Cruelty or misuse of authority may cause harm.'],
  ],
  Pentacles: [
    ['A practical opportunity offers the beginnings of prosperity.', 'Material promise may be diminished by poor judgment or excess.'],
    ['Recreation and changing practical demands invite flexibility.', 'Forced cheerfulness or an important message may need attention.'],
    ['Skill and collaboration bring recognition to careful work.', 'Mediocre work or misplaced priorities may hinder progress.'],
    ['Security and stewardship call for care with resources.', 'Clinging too tightly may create obstacles or delay.'],
    ['Hardship or exclusion deserves practical help and compassion.', 'A difficult situation may continue to bring disorder or strain.'],
    ['Generosity and fair exchange can restore balance.', 'Debt, envy, or unequal exchange may complicate assistance.'],
    ['Patient work invites a review of progress and future effort.', 'Anxiety about results may obscure what has already grown.'],
    ['Dedicated practice develops knowledge and craftsmanship.', 'Vanity or shortcuts may undermine careful work.'],
    ['Independence and prudent effort can yield material comfort.', 'A setback or unreliable promise may threaten security.'],
    ['Family, inheritance, or lasting resources shape the situation.', 'Risk or disputes may disturb established security.'],
    ['Study and practical curiosity open a promising path.', 'Waste or distraction may divert attention from learning.'],
    ['Steady responsibility supports a practical undertaking.', 'Inertia or impatience may stall reliable progress.'],
    ['Practical generosity and care create a welcoming foundation.', 'Distrust or insecurity may make generosity difficult.'],
    ['Experience and sound judgment support material stability.', 'Corruption or misplaced trust may threaten that stability.'],
  ],
}

export const deck: readonly Card[] = [
  ...major.map(([name, upright, reversed], rank) => ({
    id: `major-${rank}`, name, upright, reversed, rank, arcana: 'major' as const,
  })),
  ...(Object.keys(meanings) as Suit[]).flatMap((suit) =>
    meanings[suit].map(([upright, reversed], index) => ({
      id: `${suit.toLowerCase()}-${index + 1}`,
      name: `${ranks[index]} of ${suit}`,
      arcana: 'minor' as const,
      suit,
      rank: index + 1,
      upright,
      reversed,
    })),
  ),
]

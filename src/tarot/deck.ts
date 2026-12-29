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
  ['The Fool', 'Taking a leap can open up exciting possibilities, but it’s worth keeping an eye out for folly too.', 'Take a moment before your next step; carelessness or distraction could lead you astray.'],
  ['The Magician', 'You can bring an intention to life by making use of your skills and resourcefulness.', 'Look beyond appearances and consider whether someone’s abilities are being put to the wrong use.'],
  ['The High Priestess', 'Listen to your intuition and make room for mystery and the things left unsaid.', 'Hidden motives or a surface-level understanding could be getting in the way of a deeper truth.'],
  ['The Empress', 'Creativity, abundance and a little nurturing can give something room to grow.', 'Clarity may be emerging from confusion, even if making a decision still feels difficult.'],
  ['The Emperor', 'A bit of structure and thoughtful leadership can bring some welcome stability.', 'Compassion may help, although immaturity or someone standing in the way could complicate things.'],
  ['The Hierophant', 'Tradition, teaching and shared values can offer a little guidance.', 'Harmony and understanding are possible, but being overly kind could make it harder to stand firm.'],
  ['The Lovers', 'Connection and attraction can help you find your way through a challenge.', 'A plan might have flaws, or something may not have worked out as hoped. Take time to reflect.'],
  ['The Chariot', 'Determination and discipline can help you keep moving forward with what you’ve started.', 'A disagreement or defeat might interrupt your progress for now.'],
  ['Strength', 'You can meet a difficult moment with courage, patience and compassion.', 'Self-doubt or using too much force could leave your confidence feeling a little shaky.'],
  ['The Hermit', 'Take care and look closely; appearances or someone’s intentions may not be quite what they seem.', 'Keeping things hidden or being overly cautious could make it harder to see the bigger picture.'],
  ['Wheel of Fortune', 'Things are turning, bringing change and the possibility of something new.', 'Abundance may come in excess, so it’s worth thinking about what you really need.'],
  ['Justice', 'Fairness, accountability and clear judgement are important here.', 'Take a closer look at any bias or imbalance that hasn’t yet been addressed.'],
  ['The Hanged Man', 'A pause or sacrifice might help you see things from a different angle.', 'Consider whether self-interest or pressure to follow the crowd is shaping your perspective.'],
  ['Death', 'An ending can make space for change and a fresh beginning.', 'Change might be taking longer than expected, or it may feel difficult to accept.'],
  ['Temperance', 'Finding a balance and bringing things together thoughtfully can help you stay grounded.', 'Competing priorities or too much of something could be throwing you off balance.'],
  ['The Devil', 'Take a look at the powerful attachments or pressures that may be affecting you.', 'Feeling weak or seeing only part of the picture may be keeping an unhelpful pattern going.'],
  ['The Tower', 'A sudden disruption may reveal that something beneath it can no longer hold.', 'Oppression or a smaller upheaval could be showing you that the strain is building.'],
  ['The Star', 'Things might have been difficult lately, and a sense of loss may remain, but there’s still room for hope.', 'Arrogance or feeling powerless could make it harder to see the situation clearly.'],
  ['The Moon', 'Things might feel uncertain or not quite as they appear, so take your time and look closely.', 'Some hidden confusion may be clearing, although things might still feel uncertain.'],
  ['The Sun', 'Clarity, energy and shared happiness can help light the way forward.', 'Something positive may be delayed or feel a little clouded for the moment.'],
  ['Judgement', 'A moment of awakening invites you to look honestly at things and make a fresh start.', 'Hesitation or self-doubt could be delaying an honest reckoning that needs to happen.'],
  ['The World', 'A cycle is coming to a fulfilling close, opening the way for a wider journey.', 'Feeling stuck or leaving a cycle unfinished may be holding completion at bay.'],
]

const ranks = ['Ace', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Page', 'Knight', 'Queen', 'King'] as const

const meanings: Record<Suit, readonly (readonly [string, string])[]> = {
  Wands: [
    ['A new project or creative opportunity could be starting to take shape.', 'A promising start might be delayed or begin to lose its direction.'],
    ['Think about the possibilities that come with influence, as well as the responsibility.', 'Unexpected news or a feeling of unease could unsettle your plans.'],
    ['Working together and looking ahead can help with the work you’ve already begun.', 'Things might be getting easier, although there’s still work to do.'],
    ['There’s a chance to celebrate and enjoy some harmony; a lovely foundation to build on.', 'Prosperity is possible, even if getting there feels a little uneven.'],
    ['Competition and lively challenges could be putting your ambition to the test.', 'Arguments or complications might get in the way of a fair contest.'],
    ['Your continued efforts may be followed by recognition or some encouraging news.', 'Worry about opposition could make it difficult to enjoy a hard-won success.'],
    ['A challenge may be testing what you believe in. It’s okay to stand your ground.', 'Hesitation or uncertainty could make it harder to stand your ground.'],
    ['Things are moving quickly, so take a moment to notice where your energy is going.', 'Jealousy or arguments could interrupt the progress you’re making.'],
    ['Your resilience and preparation can help you face the challenge that remains.', 'Obstacles or delays might be testing how much energy you have left.'],
    ['You may be carrying a heavy responsibility, so be gentle with yourself as you handle it.', 'A burden, intrigue or competing demands need a closer look.'],
    ['An energetic messenger may bring news or spark a fresh interest.', 'Indecision or unwelcome news could interrupt a new beginning.'],
    ['Movement or a departure brings an energetic change of scene.', 'Impatience or conflict may make a transition feel unsettled.'],
    ['Warmth and confidence can help you be both generous and practical.', 'Jealousy or resistance could be making a relationship more complicated.'],
    ['Maturity and conscientious leadership can help support the work ahead.', 'Good intentions may be tempered by a harsh or inflexible approach.'],
  ],
  Cups: [
    ['A new emotional opening invites you to be receptive and connect with others.', 'A new emotional beginning might feel uncertain and need a little more clarity.'],
    ['Mutual understanding or a partnership can create a meaningful connection.', 'A misunderstanding or imbalance could be putting a connection under strain.'],
    ['Friendship and celebrating together can bring comfort and a sense of abundance.', 'Something may come to a swift and decisive conclusion.'],
    ['If you’re feeling dissatisfied, take a moment to consider what you might be overlooking.', 'A new connection or possibility could help you see things differently.'],
    ['It’s okay to acknowledge a loss, even when there’s still something left to hold on to.', 'An unexpected return or a renewed connection could bring some comfort.'],
    ['Memories and kindness from the past may be shaping things in the present.', 'Your attention may be turning towards what’s ahead rather than what’s already passed.'],
    ['There are lots of tempting possibilities, so let your imagination wander while choosing carefully.', 'Getting clear on your intention can help bring your scattered wishes into focus.'],
    ['Leaving can be difficult, but it might lead you towards a more meaningful search.', 'A renewed interest in pleasure or celebration might be drawing you back.'],
    ['Take a moment to appreciate the contentment and wishes that have come true.', 'Something imperfect, or confidence placed in the wrong thing, could complicate your satisfaction.'],
    ['Emotional harmony and a sense of belonging may be coming into view.', 'Conflict or changing loyalties could be disturbing the peace at home.'],
    ['A thoughtful message or creative invitation is worth paying attention to.', 'A distraction or an unhelpful inclination could make the message harder to see clearly.'],
    ['An invitation or someone reaching out could offer a chance to connect.', 'Take care: a proposal may not be reliable, or there could be deception involved.'],
    ['Compassion and imagination can help you listen thoughtfully.', 'Doubt or impressions you can’t rely on could make clear judgement more difficult.'],
    ['Thoughtful kindness and creative intelligence can help guide your response.', 'Double-dealing or unfairness may be making it difficult to trust.'],
  ],
  Swords: [
    ['A clear idea or decisive action can help cut through the confusion.', 'When force is used without care, it can become excessive or destructive.'],
    ['A tricky balance needs a calm, carefully considered decision.', 'Conflicting loyalties or deception could be upsetting the balance.'],
    ['Sorrow or separation can be painful. Give yourself space to acknowledge it honestly.', 'Confusion or hurt that lingers might make recovery more complicated.'],
    ['Rest and a little quiet reflection can give you space to recover.', 'After a period of rest, you may be ready for a careful return to action.'],
    ['Conflict can bring loss, dishonour or a painful setback.', 'A loss or solemn ending deserves to be acknowledged.'],
    ['A journey or transition may open up a possible way forward.', 'Something could come out into the open through a disclosure or proposal.'],
    ['A strategy can help, but take care to consider the effect it might have.', 'Good advice or a different approach could help make the problem clearer.'],
    ['Feeling restricted can make it difficult to see the choices available to you.', 'An unexpected difficulty or hesitation might keep a restriction in place for longer.'],
    ['Worry and grief deserve care and attention; you don’t have to face them in isolation.', 'Doubt or shame might make reaching out for support feel difficult.'],
    ['A painful ending marks the close of a difficult chapter.', 'A temporary improvement could bring some relief from the strain.'],
    ['Staying alert and curious can help you discover what’s going on.', 'An unexpected difficulty might test how alert you can stay.'],
    ['Quick, determined action can help you tackle a demanding situation.', 'Impulsiveness or conflict could send that energy in the wrong direction.'],
    ['Seeing clearly and thinking independently can help you make an honest judgement.', 'Bitterness or a narrow view could make a separation feel even deeper.'],
    ['Reason and authority can help bring order to a difficult situation.', 'Cruelty or the misuse of authority can cause real harm.'],
  ],
  Pentacles: [
    ['A practical opportunity could be the start of greater prosperity.', 'Poor judgement or excess might lessen the promise of material gain.'],
    ['Make room for recreation and stay flexible as practical demands change.', 'Forced cheerfulness or an important message may need your attention.'],
    ['Skill, teamwork and careful work can bring well-earned recognition.', 'Work that falls short or priorities in the wrong place may slow progress.'],
    ['Looking after your resources carefully can help you build security.', 'Holding on too tightly could create obstacles or delays.'],
    ['Hardship or feeling excluded deserves practical support and compassion.', 'Things may still feel difficult, with disorder or strain continuing for now.'],
    ['Generosity and a fair exchange can help bring things back into balance.', 'Debt, envy or an unequal exchange might make offering or receiving help more complicated.'],
    ['You’ve been putting in patient work. Take a moment to review your progress and what comes next.', 'Worry about the results might make it hard to see how much has already grown.'],
    ['Time and dedicated practice can help your knowledge and craftsmanship grow.', 'Vanity or taking shortcuts could undermine the care you’ve put into your work.'],
    ['Independence and careful effort can lead to some welcome material comfort.', 'A setback or an unreliable promise could put your security at risk.'],
    ['Family, inheritance or resources built to last may be shaping the situation.', 'Risk or disagreements could unsettle the security you’ve established.'],
    ['Studying and being curious about practical matters can open up a promising path.', 'Waste or distractions could pull your attention away from learning.'],
    ['A steady, responsible approach can support a practical project.', 'Feeling stuck or becoming impatient might slow the steady progress you’ve made.'],
    ['Practical generosity and care can create a warm, welcoming foundation.', 'Distrust or feeling insecure might make it difficult to be generous.'],
    ['Experience and sound judgement can help support material stability.', 'Corruption or trust placed in the wrong person could threaten that stability.'],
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

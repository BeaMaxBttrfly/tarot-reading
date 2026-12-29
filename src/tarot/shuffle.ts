export function shuffle<T>(cards: readonly T[], random: () => number): T[] {
  const result = [...cards]
  for (let i = result.length - 1; i > 0; i--) {
    const value = random()
    if (!Number.isFinite(value) || value < 0 || value >= 1) throw new RangeError('Random value must be in [0, 1)')
    const j = Math.floor(value * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function cut<T>(cards: readonly T[], index: number): T[] {
  if (!Number.isInteger(index) || index < 0 || index > cards.length) throw new RangeError('Invalid cut position')
  return [...cards.slice(index), ...cards.slice(0, index)]
}

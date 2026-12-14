import { levels, limits, stats } from './rules.js'

// Par ordre de priorité. Les deux premières caractéristiques définissent la spécialité.
export const profiles = {
  Polyvalent: Object.keys(stats),
  Acrobate: ['DEX', 'FOR', 'CON', 'CHA', 'SAG', 'INT'],
  Artisan: ['DEX', 'INT', 'SAG', 'CON', 'FOR', 'CHA'],
  Artiste: ['CHA', 'DEX', 'SAG', 'INT', 'CON', 'FOR'],
  Athlète: ['FOR', 'CON', 'DEX', 'SAG', 'CHA', 'INT'],
  Diplomate: ['CHA', 'SAG', 'INT', 'DEX', 'CON', 'FOR'],
  Enquêteur: ['INT', 'DEX', 'SAG', 'CHA', 'CON', 'FOR'],
  Érudit: ['INT', 'SAG', 'CHA', 'DEX', 'CON', 'FOR'],
  Guérisseur: ['SAG', 'INT', 'CON', 'DEX', 'CHA', 'FOR'],
  Pisteur: ['SAG', 'DEX', 'CON', 'INT', 'FOR', 'CHA'],
  Sentinelle: ['CON', 'SAG', 'FOR', 'DEX', 'INT', 'CHA'],
}

export function profileValues(profile, level) {
  const order = profiles[profile]
  const { budget, cap } = limits(level)
  const weights = profile === 'Polyvalent' ? order.map(() => 1) : [31, 23, 16, 12, 10, 8]
  let remaining = budget
  let weight = weights.reduce((sum, n) => sum + n, 0)
  return Object.fromEntries(order.map((key, index) => {
    // Reporter les arrondis et les points au-delà du plafond sur les valeurs suivantes.
    const points = Math.min(cap, Math.round(remaining * weights[index] / weight))
    remaining -= points
    weight -= weights[index]
    return [key, points]
  }))
}

export function varyProfile(profile, level, previous) {
  const order = profiles[profile]
  const [first, second, ...others] = order
  const { budget, cap } = limits(level)
  const spread = Math.round(budget / 25)
  // Repartir du profil de base pour que les écarts ne s'accumulent pas.
  let values = profileValues(profile, level)
  // Les transferts par paires gardent le budget exact, sans toucher deux fois à la même valeur.
  for (let i = 0; i < order.length / 2; i++) {
    const a = order[i]
    const b = order[order.length - 1 - i]
    const choices = []
    for (let delta = -spread; delta <= spread; delta++) {
      const next = { ...values, [a]: values[a] + delta, [b]: values[b] - delta }
      if ([next[a], next[b]].some(n => n < levels.minimum || n > cap)) continue
      if (profile !== 'Polyvalent' && (next[first] <= next[second] || others.some(key => next[key] >= next[second]))) continue
      if (order.every(key => next[key] === previous[key])) continue
      choices.push(next)
    }
    if (choices.length) values = choices[Math.floor(Math.random() * choices.length)]
  }
  return values
}

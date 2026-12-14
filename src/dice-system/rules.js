export const stats = {
  FOR: ['Force', 'Efforts, force brute, attaques physiques'],
  DEX: ['Dextérité', 'Agilité, précision, réflexes, initiative'],
  CON: ['Constitution', 'Endurance, résistance, points de vie'],
  INT: ['Intelligence', 'Raisonnement, connaissances, magie'],
  SAG: ['Sagesse', 'Perception, intuition, maîtrise spirituelle, éther'],
  CHA: ['Charisme', 'Persuasion, intimidation, présence'],
}

export const levels = {
  minimum: 0,
  budget: 60,
  increment: 5,
  caps: [[1, 20], [4, 30], [7, 40], [10, 50]],
  basePV: 100,
  baseEther: 100,
}

export const experience = {
  1: ['Novice', 'débute et a encore besoin qu’on lui montre chaque étape.'],
  2: ['Apprenti', 'sait reproduire ce qu’on lui a montré, avec quelques conseils en chemin.'],
  3: ['Initié', 'connaît les bases et se débrouille sans aide dans les situations familières.'],
  4: ['Autonome', 'sait prendre des initiatives et corriger ses erreurs sans aide.'],
  5: ['Confirmé', 'a assez de pratique pour improviser face aux imprévus du quotidien.'],
  6: ['Expérimenté', 'sait choisir entre plusieurs façons de faire et expliquer son choix.'],
  7: ['Chevronné', 'reconnaît les premiers signes d’une difficulté et sait comment l’éviter.'],
  8: ['Spécialiste', 'connaît les subtilités de son domaine. On lui demande conseil dans les cas inhabituels.'],
  9: ['Expert', 'sait déceler l’origine d’un problème complexe à partir de quelques indices.'],
  10: ['Maître', 'maîtrise son domaine au point de concevoir ses propres méthodes et de les transmettre.'],
}

export const levelOptions = Object.keys(experience).map(Number)

export function limits(level) {
  return {
    budget: levels.budget + (level - 1) * levels.increment,
    cap: levels.caps.findLast(([start]) => level >= start)[1],
  }
}

export function blankSheet() {
  const values = Object.fromEntries(Object.keys(stats).map(key => [key, levels.minimum]))
  return { name: '', level: 1, values }
}

function resourceBonus(value) {
  return Math.floor(Math.max(0, value) / 10) * 10
}

export function allocation({ level, values }) {
  const { budget, cap } = limits(level)
  const points = Object.keys(stats).map(key => values[key])
  const spent = points.reduce((sum, value) => sum + Number(value), 0)
  const inRange = points.every(value => Number.isInteger(value) && value >= levels.minimum && value <= cap)
  return {
    budget, cap, spent, inRange, remaining: budget - spent,
    pv: levels.basePV + resourceBonus(values.CON),
    ether: levels.baseEther + resourceBonus(values.SAG),
  }
}

export function validSheet(sheet) {
  if (!sheet || typeof sheet.name !== 'string' || !sheet.name.trim() ||
      !levelOptions.includes(sheet.level) || !sheet.values) return false
  const { remaining, inRange } = allocation(sheet)
  return inRange && remaining === 0
}

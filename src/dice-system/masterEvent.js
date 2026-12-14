import { allocation, levelOptions, stats, validSheet } from './rules.js'

// Identifiants du modèle FFXIV de MasterEvent, indépendants de l’ordre des lignes.
const ids = {
  FOR: 'da794cb5',
  DEX: '909a372d',
  CON: 'd53818ba',
  INT: 'cfe68d19',
  SAG: 'b751c373',
  CHA: '1ccf071e',
}

export function importCharacter(data) {
  // Les anciens exports Nexus contiennent déjà le niveau.
  if (validSheet(data)) {
    const values = Object.fromEntries(Object.keys(stats).map(code => [code, data.values[code]]))
    return { name: data.name, level: data.level, values }
  }

  if (data?.TemplateName !== 'FFXIV' || typeof data.Name !== 'string' || !data.Name.trim() ||
      !Array.isArray(data.Stats) || data.Stats.some(stat => typeof stat?.Id !== 'string' || !Number.isInteger(stat.Modifier))) {
    throw new Error('Modèle FFXIV attendu')
  }

  const values = {}
  for (const [code, id] of Object.entries(ids)) {
    const matches = data.Stats.filter(stat => stat.Id === id)
    if (matches.length !== 1) {
      throw new Error('Caractéristique absente, dupliquée ou invalide')
    }
    values[code] = matches[0].Modifier
  }

  // Le plugin ne stocke pas le niveau. Une fiche incomplète peut encore être répartie.
  const level = levelOptions.find(candidate => {
    const { remaining, inRange } = allocation({ level: candidate, values })
    return remaining >= 0 && inRange
  })
  if (!level) throw new Error('Répartition hors limites')
  return { name: data.Name, level, values, masterEvent: data }
}

function currentValue(value, previousMax, max) {
  // Une jauge pleine suit le nouveau plafond. Une jauge entamée conserve sa valeur.
  if (!Number.isInteger(value) || value === previousMax) return max
  return Math.max(0, Math.min(value, max))
}

export function toMasterEvent(sheet) {
  const { pv, ether } = allocation(sheet)
  const original = sheet.masterEvent ?? {}
  const entries = Object.entries(ids)
  const source = original.Stats ?? entries.map(([, Id]) => ({ Id }))
  return {
    ...original,
    Name: sheet.name.trim(),
    TemplateName: 'FFXIV',
    Hp: currentValue(original.Hp, original.HpMax, pv),
    HpMax: pv,
    Mp: currentValue(original.Mp, original.MpMax, ether),
    MpMax: ether,
    Stats: source.map(stat => {
      const entry = entries.find(([, id]) => id === stat.Id)
      if (!entry) return stat
      const [code] = entry
      return { ...stat, Name: stats[code][0], Modifier: sheet.values[code] }
    }),
  }
}

export function sheetFilename(name) {
  const safe = name.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g, '_').replace(/[. ]+$/, '')
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(\.|$)/i.test(safe)) return '_' + safe + '.json'
  return (safe || 'Personnage') + '.json'
}

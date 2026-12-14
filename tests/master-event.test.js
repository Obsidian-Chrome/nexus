import test from 'node:test'
import assert from 'node:assert/strict'
import { importCharacter, sheetFilename, toMasterEvent } from '../src/dice-system/masterEvent.js'
import { blankSheet, levelOptions, limits, validSheet } from '../src/dice-system/rules.js'

// Format de la fiche vierge Test.json produite par le modèle FFXIV.
const example = {
  Name: 'Test',
  TemplateName: 'FFXIV',
  Hp: 100, HpMax: 100, Mp: 100, MpMax: 100,
  Stats: [
    { Id: 'da794cb5', Name: 'Force', Modifier: 0 },
    { Id: '909a372d', Name: 'Dextérité', Modifier: 0 },
    { Id: 'd53818ba', Name: 'Constitution', Modifier: 0 },
    { Id: 'cfe68d19', Name: 'Intelligence', Modifier: 0 },
    { Id: 'b751c373', Name: 'Sagesse', Modifier: 0 },
    { Id: '1ccf071e', Name: 'Charisme', Modifier: 0 },
  ],
}

test('La fiche vierge du plugin est un brouillon de niveau 1', () => {
  const draft = importCharacter(example)
  assert.equal(draft.level, 1)
  assert.equal(validSheet(draft), false)
  assert.deepEqual(draft.values, blankSheet().values)
  assert.deepEqual(toMasterEvent(draft), example)
  assert.deepEqual(toMasterEvent({ ...blankSheet(), name: 'Test' }), example)
})

test('Un aller-retour retrouve chacun des dix niveaux sans champ ajouté au JSON', () => {
  for (const level of levelOptions) {
    const sheet = { ...blankSheet(), name: 'Alys', level }
    const { budget } = limits(level)
    const keys = Object.keys(sheet.values)
    for (let i = 0; i < budget; i++) sheet.values[keys[i % keys.length]]++
    const exported = toMasterEvent(sheet)
    assert.deepEqual(Object.keys(exported), Object.keys(example))
    const result = importCharacter(exported)
    assert.equal(result.level, level)
    assert.deepEqual(result.values, sheet.values)
    assert.ok(validSheet(result))
  }
})

test('L’import se fie aux identifiants et conserve les compteurs et les jauges entamées', () => {
  const data = structuredClone(example)
  data.Stats.reverse()
  data.Stats.find(s => s.Name === 'Force').Modifier = 21
  data.Counters = [{ Name: 'Test', Value: 3 }]
  data.Hp = 0
  data.Mp = 104
  data.MpMax = 110
  const sheet = importCharacter(data)
  assert.equal(sheet.level, 4)
  assert.equal(sheet.values.FOR, 21)
  sheet.values.CON = 24
  sheet.values.SAG = 9
  sheet.values.DEX = 21
  const output = toMasterEvent(sheet)
  assert.deepEqual(output.Counters, data.Counters)
  assert.deepEqual([output.Hp, output.HpMax, output.Mp, output.MpMax], [0, 120, 100, 100])
  assert.equal(output.Stats.find(s => s.Id === 'd53818ba').Modifier, 24)
  assert.equal(output.Stats.find(s => s.Id === '909a372d').Modifier, 21)
})

test('Les anciens exports Nexus restent utilisables et les jauges pleines suivent les plafonds', () => {
  const values = { FOR: 10, DEX: 10, CON: 19, INT: 1, SAG: 20, CHA: 0 }
  const sheet = importCharacter({ name: 'Alys', level: 1, values, description: '' })
  const output = toMasterEvent(sheet)
  assert.deepEqual([output.Hp, output.HpMax, output.Mp, output.MpMax], [110, 110, 120, 120])
  const draft = importCharacter(example)
  draft.values = values
  draft.name = 'Alys'
  assert.deepEqual(toMasterEvent(draft), output)
  assert.equal(sheetFilename('Alys/Exemple'), 'Alys_Exemple.json')
})

test('Refus des modèles étrangers et des statistiques manquantes, dupliquées ou hors limites', () => {
  assert.throws(() => importCharacter({ ...example, TemplateName: 'Autre' }))
  assert.throws(() => importCharacter({ ...example, Stats: example.Stats.slice(1) }))
  assert.throws(() => importCharacter({ ...example, Stats: [...example.Stats, example.Stats[0]] }))
  for (const Modifier of [51, 0.5, '20', -1]) {
    const data = structuredClone(example)
    data.Stats[0].Modifier = Modifier
    assert.throws(() => importCharacter(data))
  }
})

import test from 'node:test'
import assert from 'node:assert/strict'
import { allocation, blankSheet, levelOptions, limits, stats, validSheet } from '../src/dice-system/rules.js'
import { profiles, profileValues, varyProfile } from '../src/dice-system/profiles.js'

test('Chaque profil et ses variantes respectent les points, le plafond et les deux spécialités', () => {
  for (const [profile, order] of Object.entries(profiles)) {
    assert.deepEqual([...order].sort(), Object.keys(stats).sort())
    const [first, second, ...others] = order
    for (const level of levelOptions) {
      let values = profileValues(profile, level)
      for (let i = 0; i < 50; i++) {
        assert.ok(validSheet({ name: 'Alys', level, values }), `${profile} au niveau ${level}`)
        if (profile !== 'Polyvalent') {
          assert.ok(values[first] > values[second])
          assert.ok(others.every(key => values[second] > values[key]))
        }
        const next = varyProfile(profile, level, values)
        assert.notDeepEqual(next, values)
        values = next
      }
    }
  }
})

test('Le budget augmente de cinq points et le plafond change aux niveaux 4, 7 et 10', () => {
  const caps = [20, 20, 20, 30, 30, 30, 40, 40, 40, 50]
  caps.forEach((cap, i) => assert.deepEqual(limits(i + 1), { budget: 60 + i * 5, cap }))
})

test('Les PV et l’éther augmentent indépendamment par tranches complètes de 10', () => {
  const sheet = blankSheet()
  sheet.level = 10
  for (const threshold of [10, 20, 30, 40, 50]) {
    sheet.values.CON = threshold - 1
    sheet.values.SAG = threshold
    assert.equal(allocation(sheet).pv, 100 + threshold - 10)
    assert.equal(allocation(sheet).ether, 100 + threshold)
    sheet.values.CON = threshold
    sheet.values.SAG = threshold - 1
    assert.equal(allocation(sheet).pv, 100 + threshold)
    assert.equal(allocation(sheet).ether, 100 + threshold - 10)
  }
})

test('Les points sont répartis manuellement et le changement de niveau conserve les valeurs', () => {
  const sheet = blankSheet()
  assert.deepEqual(Object.values(sheet.values), [0, 0, 0, 0, 0, 0])
  assert.equal(allocation(sheet).remaining, 60)
  sheet.name = 'Alys'
  sheet.values.DEX = 20
  sheet.values.CON = 20
  sheet.values.SAG = 20
  assert.ok(validSheet(sheet))
  assert.equal(allocation(sheet).pv, 120)
  assert.equal(allocation(sheet).ether, 120)
  sheet.level = 2
  assert.equal(allocation(sheet).remaining, 5)
  assert.equal(validSheet(sheet), false)
  sheet.values.FOR += 5
  assert.ok(validSheet(sheet))
  sheet.level = 1
  assert.equal(allocation(sheet).remaining, -5)
  assert.equal(validSheet(sheet), false)
})

test('Une fiche importée doit être complète et respecter les bornes, même à budget égal', () => {
  const values = { FOR: 10, DEX: 10, CON: 10, INT: 10, SAG: 10, CHA: 10 }
  const sheet = { ...blankSheet(), name: 'Alys', values }
  assert.ok(validSheet(sheet))
  assert.ok(validSheet({ ...sheet, description: 'Ancienne fiche' }))
  for (const changes of [{ name: ' ' }, { level: 11 }, { values: {} }]) {
    assert.equal(validSheet({ ...sheet, ...changes }), false)
  }
  for (const changes of [
    { FOR: -1, DEX: 20, CON: 11 },
    { FOR: 21, DEX: 5, CON: 5, INT: 9 },
    { CON: 9.5, SAG: 10.5 },
    { FOR: '10' },
  ]) {
    assert.equal(validSheet({ ...sheet, values: { ...values, ...changes } }), false)
  }
})

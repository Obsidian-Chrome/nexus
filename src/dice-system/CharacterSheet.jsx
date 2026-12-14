import { useRef, useState } from 'react'
import {
  BookOpen, Check, ChevronDown, Crown, Droplet, Feather, Heart, Leaf, Minus,
  Plus, Shield, Shuffle, Sword, Trash2, Upload, Wind,
} from 'lucide-react'
import { allocation, blankSheet, experience, levels, levelOptions, stats, validSheet } from './rules'
import { profiles, profileValues, varyProfile } from './profiles'
import { importCharacter } from './masterEvent'
import ExportSheet from './ExportSheet'

const icons = { FOR: Sword, DEX: Wind, CON: Shield, INT: BookOpen, SAG: Leaf, CHA: Crown }
const storageKey = 'nexus.systeme-de-des.fiches'
const richPicker = CSS.supports('appearance', 'base-select')

function levelLabel(level) {
  return `niv.${level} (${experience[level][0].toLowerCase()})`
}

function readLibrary() {
  try {
    const sheets = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    if (Array.isArray(sheets) && sheets.every(s => validSheet(s) && typeof s.id === 'string')) {
      return sheets
    }
  } catch {
    // L’export reste disponible si le stockage local est bloqué.
  }
  return null
}

function Attribute({ code, value, cap, remaining, setValue }) {
  const [name, hint] = stats[code]
  const Icon = icons[code]
  const atCap = value >= cap
  return (
    <div className="attribute" title={hint}>
      <span className={`emblem ${code}`}><Icon /></span>
      <label htmlFor={code}>{name} <small>{code}</small></label>
      <div className="stepper" title={`${cap} maximum à ce niveau`}>
        <button aria-label={`Réduire ${name}`} disabled={value <= levels.minimum} onClick={() => setValue(value - 1)}><Minus /></button>
        <input id={code} type="number" min={levels.minimum} max={cap} value={value}
          onFocus={e => e.target.select()}
          onChange={e => setValue(e.target.value === '' ? '' : Math.trunc(Number(e.target.value)))}
          onBlur={() => setValue(Math.max(levels.minimum, Math.min(cap, value)))} />
        <button className={atCap ? 'at-cap' : ''} aria-label={atCap ? `${name} au maximum` : `Augmenter ${name}`}
          disabled={atCap || remaining <= 0} onClick={() => setValue(value + 1)}>
          {atCap ? 'Max' : <Plus />}
        </button>
      </div>
    </div>
  )
}

export default function CharacterSheet() {
  const [library, setLibrary] = useState(readLibrary)
  const [sheet, setSheet] = useState(() => library?.[0] ?? blankSheet())
  const [profile, setProfile] = useState(null)
  const [dirty, setDirty] = useState(false)
  const [message, setMessage] = useState('')
  const file = useRef(null)
  const deleteDialog = useRef(null)
  const savedSheet = library?.find(item => item.id === sheet.id)
  const { cap, remaining, budget, spent, inRange, pv, ether } = allocation(sheet)
  const valid = validSheet(sheet)

  function edit(changes) {
    setSheet({ ...sheet, ...changes })
    setDirty(true)
    setMessage('')
  }

  function chooseProfile(name) {
    if (!name) {
      edit({ values: profile.manual })
      setProfile(null)
      return
    }
    setProfile({ name, manual: profile?.manual ?? sheet.values })
    edit({ values: profileValues(name, sheet.level) })
  }

  function changeLevel(level) {
    edit(profile ? { level, values: profileValues(profile.name, level) } : { level })
  }

  function load(next, imported = false) {
    if (dirty && !window.confirm('Abandonner les modifications de la fiche en cours ?')) return
    setProfile(null)
    setSheet(next)
    setDirty(false)
    if (!imported) setMessage('')
    else if (!validSheet(next)) setMessage('Fiche importée. Complétez la répartition des points avant l’export.')
    else setMessage('Fiche importée.')
  }

  function deleteSheet() {
    deleteDialog.current.close()
    const updated = readLibrary()?.filter(item => item.id !== savedSheet.id)
    try {
      if (!updated) throw new Error()
      localStorage.setItem(storageKey, JSON.stringify(updated))
    } catch {
      setMessage('Impossible de supprimer cette fiche du navigateur.')
      return
    }
    setLibrary(updated)
    setSheet(updated[0] ?? blankSheet())
    setProfile(null)
    setDirty(false)
    setMessage(`Fiche de ${savedSheet.name} supprimée.`)
  }

  async function importSheet(event) {
    const source = event.target.files[0]
    event.target.value = ''
    if (!source) return
    try {
      load(importCharacter(JSON.parse(await source.text())), true)
    } catch {
      setMessage('Fiche invalide. Choisissez une fiche MasterEvent du modèle FFXIV ou un ancien export Nexus.')
    }
  }

  return (
    <section aria-label="Fiche de personnage">
      <div className="library">
        {library?.length ? (
          <div className="library-picker">
            <div className="sheet-select character-select">
              <select aria-label="Mes personnages" value={sheet.id ?? ''}
                onChange={e => load(library.find(item => item.id === e.target.value))}>
                <option value="" disabled hidden>Mes personnages…</option>
                {library.map(item => {
                  const level = levelLabel(item.level)
                  const label = `${item.name} | ${level}`
                  return (
                    <option key={item.id} value={item.id} data-level={level} aria-label={label}>
                      {richPicker ? item.name : label}
                    </option>
                  )
                })}
              </select>
              {savedSheet && (
                <span className="character-label" aria-hidden="true">
                  <strong>{savedSheet.name}</strong>
                  <span>{levelLabel(savedSheet.level)}</span>
                </span>
              )}
              <ChevronDown aria-hidden="true" size={17} />
            </div>
            {savedSheet && (
              <button className="delete-trigger" aria-label="Supprimer la fiche" title="Supprimer la fiche"
                onClick={() => deleteDialog.current.showModal()}><Trash2 /></button>
            )}
          </div>
        ) : <h2><Feather /> Fiche de personnage</h2>}
        <button onClick={() => load(blankSheet())}><Plus /> Nouvelle fiche</button>
      </div>

      {savedSheet && (
        <dialog ref={deleteDialog} className="parchment delete-dialog" aria-labelledby="delete-title" aria-describedby="delete-info">
          <h2 id="delete-title">Supprimer la fiche de {savedSheet.name} ?</h2>
          <p id="delete-info">La fiche sera supprimée de ce navigateur. Les fichiers exportés resteront intacts.</p>
          {dirty && <p className="warning">Les modifications en cours seront perdues.</p>}
          <div className="controls">
            <button onClick={() => deleteDialog.current.close()}>Annuler</button>
            <button className="confirm-delete" onClick={deleteSheet}><Trash2 /> Supprimer</button>
          </div>
        </dialog>
      )}

      <div className="identity">
        <label>Nom du personnage
          <input value={sheet.name} onChange={e => edit({ name: e.target.value })} />
        </label>
        <label>Niveau
          <span className="sheet-select">
            <select value={sheet.level} aria-describedby="experience" onChange={e => changeLevel(Number(e.target.value))}>
              {levelOptions.map(level => <option key={level} value={level}>{levelLabel(level)}</option>)}
            </select>
            <ChevronDown aria-hidden="true" size={17} />
          </span>
        </label>
      </div>
      <p id="experience">
        <strong>{sheet.name.trim() || 'Votre personnage'}</strong> {experience[sheet.level][1]}
      </p>

      <div className="profile-picker">
        <label htmlFor="profile">Profil</label>
        <div className="sheet-select">
          <select id="profile" value={profile?.name ?? ''} onChange={e => chooseProfile(e.target.value)}>
            <option value="">Répartition libre</option>
            {Object.entries(profiles).map(([name, order]) => (
              <option key={name} value={name}>
                {name === 'Polyvalent' ? name : `${name} (${order[0]}, ${order[1]})`}
              </option>
            ))}
          </select>
          <ChevronDown aria-hidden="true" size={17} />
        </div>
        <button disabled={!profile} title="Varier la répartition du profil"
          onClick={() => edit({ values: varyProfile(profile.name, sheet.level, sheet.values) })}>
          <Shuffle /> Varier
        </button>
      </div>

      <div className="distribution">
        <h2>Caractéristiques</h2>
        <span aria-live="polite" className={remaining < 0 ? 'warning' : ''}>
          {remaining === 0
            ? inRange && <Check size={18} aria-label="Tous les points sont répartis" />
            : `${Math.abs(remaining)} point${Math.abs(remaining) > 1 ? 's' : ''} à ${remaining < 0 ? 'retirer' : 'répartir'}`}
        </span>
      </div>
      <progress max={budget} value={spent} aria-label="Points utilisés" />

      <div className="attributes">
        {Object.keys(stats).map(key => (
          <Attribute key={key} code={key} value={sheet.values[key]} cap={cap} remaining={remaining}
            setValue={value => {
              if (value === sheet.values[key]) return
              setProfile(null)
              edit({ values: { ...sheet.values, [key]: value } })
            }} />
        ))}
      </div>
      {!inRange && <p className="warning">Chaque valeur doit être comprise entre {levels.minimum} et {cap}.</p>}
      <div className="vitals">
        <span><Heart /> PV max. <b>{pv}</b></span>
        <span><Droplet /> Éther max. <b>{ether}</b></span>
      </div>

      <div className="controls">
        <input type="file" accept=".json,application/json" hidden ref={file} onChange={importSheet} />
        <button onClick={() => file.current.click()}><Upload /> Importer</button>
        <ExportSheet sheet={sheet} disabled={!valid} onExport={text => {
          setDirty(false)
          setMessage(text)
        }} />
      </div>
      {message && <p role="status">{message}</p>}
    </section>
  )
}

import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BookOpen, Download, Feather } from 'lucide-react'
import CharacterSheet from './CharacterSheet'
import InstallMasterEvent from './InstallMasterEvent'
import Rulebook from './Rulebook'
import './style.css'

function Ornament() {
  return (
    <svg aria-hidden="true" viewBox="0 0 132 36" fill="currentColor">
      <path d="M0 18 82 16.8 95 18 82 19.2Z" />
      <path fill="none" stroke="currentColor" strokeWidth="1.25" d="
        M24 18C58 18 70 3 86 3c15 0 12 14 3 10-5-2-1-8 2-5
        M24 18C58 18 70 33 86 33c15 0 12-14 3-10-5 2-1 8 2 5
        M92 18q13-2 20-13 6 10 16 13-10 3-16 13-7-11-20-13Z" />
      <path d="M48 18Q71 15 81 7q-2 8-33 11M48 18q23 3 33 11-2-8-33-11" />
      <path fill="#fff1bc" d="m103 18 9-6 8 6-8 6Z" />
      <path d="m103 18 9 6 8-6Z" fill="#c69148" />
    </svg>
  )
}

function currentTab() {
  if (location.hash === '#regles' || location.hash.startsWith('#chapitre-')) return 'book'
  return location.hash === '#personnage' ? 'sheet' : 'masterevent'
}

function DiceSystem() {
  const [tab, setTab] = useState(currentTab)

  useEffect(() => {
    const syncTab = () => setTab(currentTab())
    window.addEventListener('hashchange', syncTab)
    return () => window.removeEventListener('hashchange', syncTab)
  }, [])

  function showTab(next) {
    if (next === tab) return
    const hash = { masterevent: '#masterevent', book: '#regles', sheet: '#personnage' }[next]
    history.replaceState(null, '', location.pathname + location.search + hash)
    setTab(next)
  }

  return (
    <main className={tab === 'book' ? 'reading' : ''}>
      <h1><Ornament />Système FFXIV<Ornament /></h1>
      <nav aria-label="Système FFXIV">
        <button aria-pressed={tab === 'masterevent'} onClick={() => showTab('masterevent')}><Download /> Installation</button>
        <button aria-pressed={tab === 'book'} onClick={() => showTab('book')}><BookOpen /> Règles</button>
        <button aria-pressed={tab === 'sheet'} onClick={() => showTab('sheet')}><Feather /> Personnage</button>
      </nav>
      <div className="parchment">
        <div hidden={tab !== 'sheet'}><CharacterSheet /></div>
        {tab === 'book' && <Rulebook />}
        {tab === 'masterevent' && <InstallMasterEvent />}
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')).render(<DiceSystem />)

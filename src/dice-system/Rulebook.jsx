import { useEffect, useRef, useState } from 'react'
import { levels, stats, levelOptions, limits } from './rules'

const titles = [
  'Création et niveaux',
  'Les six caractéristiques',
  'Points de vie et éther',
  'Jets et initiative',
  'Actions et déplacements',
  'Attaque, défense et soins en JcE',
  'Duels JcJ et critiques naturels',
]

function Contents() {
  const [active, setActive] = useState(1)
  const nav = useRef(null)

  useEffect(() => {
    const chapters = titles.map((_, i) => document.getElementById(`chapitre-${i + 1}`))
    let offset
    function track() {
      const current = chapters.findLastIndex(section => section.getBoundingClientRect().top <= offset)
      setActive(Math.max(1, current + 1))
    }
    function resize() {
      offset = parseFloat(getComputedStyle(chapters[0]).scrollMarginTop) + 2
      track()
    }
    chapters.find(section => '#' + section.id === location.hash)?.scrollIntoView()
    resize()
    window.addEventListener('scroll', track, { passive: true })
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('scroll', track)
      window.removeEventListener('resize', resize)
    }
  }, [])

  useEffect(() => {
    const menu = nav.current
    const link = menu.querySelector('[aria-current]')
    if (link.offsetTop < menu.scrollTop || link.offsetTop + link.offsetHeight > menu.scrollTop + menu.clientHeight) {
      menu.scrollTop = link.offsetTop - menu.clientHeight / 2
    }
  }, [active])

  return (
    <nav ref={nav} className="contents" aria-label="Sommaire">
      <h2>Sommaire</h2>
      <ol>
        {titles.map((title, i) => (
          <li key={title}>
            <a href={`#chapitre-${i + 1}`} aria-current={active === i + 1 ? 'location' : undefined}
              aria-label={`${i + 1}. ${title}`}>
              <span>{i + 1}</span> <span>{title}</span>
            </a>
          </li>
        ))}
      </ol>
      <p>{titles[active - 1]}</p>
    </nav>
  )
}

function Chapter({ number, children }) {
  return (
    <section className="chapter" id={`chapitre-${number}`}>
      <h2><span>{number}</span>{titles[number - 1]}</h2>
      {children}
    </section>
  )
}

function Table({ headings, rows, className }) {
  return (
    <table className={className}>
      <thead>
        <tr>{headings.map(title => <th key={title}>{title}</th>)}</tr>
      </thead>
      <tbody>{rows.map(([label, ...cells]) => (
        <tr key={label}>
          <th>{label}</th>
          {cells.map((cell, index) => <td key={index}>{cell}</td>)}
        </tr>
      ))}</tbody>
    </table>
  )
}

export default function Rulebook() {
  return (
    <div className="book">
      <Contents />
      <Chapters />
    </div>
  )
}

function Chapters() {
  return (
    <article aria-label="Livre de règles">
      <Chapter number={1}>
        <p>Répartissez tout le budget. Chaque caractéristique peut aller de {levels.minimum} au plafond du niveau.</p>
        <Table className="level-table" headings={['Niveau', 'Budget', 'Plafond']} rows={levelOptions.map(level => {
          const { budget, cap } = limits(level)
          return [level, budget, cap]
        })} />
      </Chapter>
      <Chapter number={2}>
        <Table headings={['Caractéristique', 'Exemples']} rows={Object.entries(stats).map(
          ([key, [name, hint]]) => [`${name} (${key})`, hint]
        )} />
      </Chapter>
      <Chapter number={3}>
        <p><strong>PV max.</strong> {levels.basePV} + 10 par tranche complète de 10 en Constitution.<br />
          <strong>Éther max.</strong> {levels.baseEther} + 10 par tranche complète de 10 en Sagesse.</p>
      </Chapter>
      <Chapter number={4}>
        <p><strong>Jet</strong> = 1d100 + caractéristique. Ajoutez le bonus ou soustrayez le malus éventuel.</p>
        <p><strong>Initiative</strong> = 1d100 + DEX. Jouez par ordre décroissant. En cas d’égalité, le MJ départage les joueurs ou leur fait relancer le dé.</p>
      </Chapter>
      <Chapter number={5}>
        <p>Par tour, vous avez droit à <strong>une action principale</strong> et à <strong>10 yalms</strong> de déplacement. Le MJ arbitre les interactions mineures.</p>
      </Chapter>
      <Chapter number={6}>
        <p>Face à un PNJ, seul le joueur lance les dés. Les <strong>1 et 100 naturels</strong> priment sur le total.</p>
        <p>Pour une attaque ou un soin multicible, faites un seul jet avec <strong>−10 par cible supplémentaire</strong>. Le même palier s’applique à tous. Le MJ tranche en cas de critique.</p>
        <Table headings={['Résultat', 'Attaque']} rows={[
          ['1 naturel', 'L’attaquant subit 10 dégâts'],
          ['1 à 29', 'Attaque ratée'], ['30 à 49', '10 dégâts'], ['50 à 74', '20 dégâts'],
          ['75 à 94', '30 dégâts'], ['95 à 114', '40 dégâts'], ['115 ou plus', '50 dégâts'],
          ['100 naturel', '100 dégâts'],
        ]} />
        <p>La défense vise un seul adversaire. La contre-attaque ne demande aucun jet supplémentaire.</p>
        <Table headings={['Résultat', 'Défense']} rows={[
          ['1 naturel', '20 dégâts subis'], ['1 à 49', '10 dégâts subis'],
          ['50 à 94', 'Aucun dégât'], ['95 à 114', 'Contre-attaque de 10 dégâts'],
          ['115 ou plus', 'Contre-attaque de 20 dégâts'], ['100 naturel', 'Contre-attaque de 100 dégâts'],
        ]} />
        <Table headings={['Résultat', 'Soin (limité aux PV max.)']} rows={[
          ['1 naturel', 'Complication à arbitrer par le MJ'], ['1 à 19', 'Soin échoué'],
          ['20 à 49', '10 PV'], ['50 à 79', '20 PV'], ['80 à 94', '30 PV'],
          ['95 à 114', '40 PV'], ['115 ou plus', '50 PV'], ['100 naturel', 'Restauration complète'],
        ]} />
      </Chapter>
      <Chapter number={7}>
        <p>Comparez les jets d’attaque et de défense. À égalité, aucun dégât. Si l’attaque l’emporte, l’écart détermine les dégâts.</p>
        <Table headings={['Avance de l’attaque', 'Dégâts']} rows={[
          ['1 à 19', 10], ['20 à 39', 20], ['40 à 59', 30], ['60 à 79', 40], ['80 ou plus', 50],
        ]} />
        <p>Une défense gagnante bloque l’attaque. À partir de 40 points d’avance, elle permet une contre-attaque de 10 dégâts.</p>
        <p>Un 100 naturel ne garantit pas la victoire. En cas de double 100, comparez les totaux. Un double 1 annule tous les dégâts.</p>
        <Table headings={['Dé naturel', 'Effet']} rows={[
          ['100 en attaque', 'Si elle gagne, +20 dégâts, jusqu’à 70.'],
          ['100 en défense', 'Si elle gagne, contre-attaque de 20 dégâts, quelle que soit la marge.'],
          ['1 en attaque', 'L’attaque échoue et l’attaquant subit 10 dégâts.'],
          ['1 en défense', 'La défense échoue. Le MJ arbitre le cumul des 10 dégâts supplémentaires avec la marge, y compris si elle est nulle ou négative.'],
        ]} />
      </Chapter>
    </article>
  )
}

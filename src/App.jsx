import { useState, useEffect } from 'react'
import { Dices, ExternalLink, Globe, Users, Music, Briefcase, BookOpen, ArrowLeft, Search, Clock, MapPin, Home, Download, Upload, Heart, MessageCircle, Send, Bookmark, Monitor, Play, Calendar, Radio as RadioIcon } from 'lucide-react'
import annuaireData from './data/annuaire.json'
import artistesData from './data/artistes.json'
import reseauxData from './data/reseaux.json'
import eventsData from './data/events.json'
import NeolensGenerator from './components/NeolensGenerator'
import HolofansGenerator from './components/HolofansGenerator'
import PingGenerator from './components/PingGenerator'
import HexagonBackground from './components/HexagonBackground'
import PyonPixNightcity from './components/PyonPixNightcity'
import PyonPixCentreVille from './components/PyonPixCentreVille'
import PyonPixPubs from './components/PyonPixPubs'
import Visualizer from './components/Visualizer'
import Coven from './components/Coven'
import CovenDVD from './components/CovenDVD'
import Radio from './components/Radio'
import EventsCalendar from './components/EventsCalendar'
import MonthCalendar from './components/MonthCalendar'
import EventModal from './components/EventModal'
import EventDetailModal from './components/EventDetailModal'
import EventFilters from './components/EventFilters'
import LyricsSyncer from './components/LyricsSyncer'

const Footer = () => (
  <footer className="border-t border-zinc-800 mt-auto relative z-10">
    <div className="max-w-7xl mx-auto px-8 py-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <span className="text-gray-400 text-sm">Nexus - FFXIV © {new Date().getFullYear()}</span>
        </div>
        
        <a
          href="https://discord.gg/KKJSb3rKjD"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
          </svg>
          <span className="text-sm font-medium">Rejoindre le Discord</span>
        </a>
      </div>
    </div>
  </footer>
)

function App() {
  const [typedText, setTypedText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState(null)
  const [searchText, setSearchText] = useState('')
  const [selectedServers, setSelectedServers] = useState([])
  const [selectedLocations, setSelectedLocations] = useState([])
  const [selectedTypes, setSelectedTypes] = useState([])
  const [activeTab, setActiveTab] = useState('servers')
  const [searchArtiste, setSearchArtiste] = useState('')
  const [sortAnnuaire, setSortAnnuaire] = useState('asc')
  const [sortArtistes, setSortArtistes] = useState('asc')
  const [selectedReseau, setSelectedReseau] = useState(null)
  const [showPyonPixNightcity, setShowPyonPixNightcity] = useState(false)
  const [showPyonPixCentreVille, setShowPyonPixCentreVille] = useState(false)
  const [showPyonPixPubs, setShowPyonPixPubs] = useState(false)
  const [showCoven, setShowCoven] = useState(false)
  const [showCovenVisualizer, setShowCovenVisualizer] = useState(false)
  const [showCovenDVD, setShowCovenDVD] = useState(false)
  const [showRadio, setShowRadio] = useState(false)
  const [showLyricsSyncer, setShowLyricsSyncer] = useState(false)
  const [showCopyNotification, setShowCopyNotification] = useState(false)
  const [selectedDayEvents, setSelectedDayEvents] = useState(null)
  const [selectedEventDate, setSelectedEventDate] = useState(null)
  const [selectedEventDetail, setSelectedEventDetail] = useState(null)
  const [eventFilters, setEventFilters] = useState({
    startDate: '',
    endDate: '',
    startTime: '',
    endTime: ''
  })
  const [neolensPost, setNeolensPost] = useState({
    images: [
      { url: '', position: { x: 0, y: 0 }, zoom: 1 },
      { url: '', position: { x: 0, y: 0 }, zoom: 1 },
      { url: '', position: { x: 0, y: 0 }, zoom: 1 }
    ],
    currentImageIndex: 0,
    avatar: '',
    avatarPosition: { x: 0, y: 0 },
    avatarZoom: 1,
    username: 'Utilisateur',
    mentions: '',
    caption: '',
    hashtags: '',
    likes: '42',
    comments: [
      { username: '', text: '', likes: '' },
      { username: '', text: '', likes: '' },
      { username: '', text: '', likes: '' }
    ]
  })
  const [holofansPost, setHolofansPost] = useState({
    images: [
      { url: '', position: { x: 0, y: 0 }, zoom: 1 },
      { url: '', position: { x: 0, y: 0 }, zoom: 1 },
      { url: '', position: { x: 0, y: 0 }, zoom: 1 }
    ],
    currentImageIndex: 0,
    avatar: '',
    avatarPosition: { x: 0, y: 0 },
    avatarZoom: 1,
    username: 'Utilisateur',
    mentions: '',
    caption: '',
    likes: '42',
    isLocked: false,
    comments: [
      { username: '', text: '', likes: '' },
      { username: '', text: '', likes: '' },
      { username: '', text: '', likes: '' }
    ]
  })
  const getParisTimestamp = () => {
    const now = new Date()
    const parisTime = new Date(now.toLocaleString('en-US', { timeZone: 'Europe/Paris' }))
    const hours = parisTime.getHours().toString().padStart(2, '0')
    const minutes = parisTime.getMinutes().toString().padStart(2, '0')
    const day = parisTime.getDate()
    const months = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.']
    const month = months[parisTime.getMonth()]
    const year = parisTime.getFullYear()
    return `${hours}:${minutes} · ${day} ${month} ${year}`
  }

  const [pingPost, setPingPost] = useState({
    image: '',
    imagePosition: { x: 0, y: 0 },
    imageZoom: 1,
    avatar: '',
    avatarPosition: { x: 0, y: 0 },
    avatarZoom: 1,
    username: 'Utilisateur',
    handle: 'utilisateur',
    text: '',
    timestamp: getParisTimestamp(),
    replies: '0',
    repings: '0',
    likes: '0'
  })
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [isDraggingAvatar, setIsDraggingAvatar] = useState(false)
  const [dragStartAvatar, setDragStartAvatar] = useState({ x: 0, y: 0 })
  const [showComments, setShowComments] = useState(false)
  const [showMentions, setShowMentions] = useState(false)
  const [searchRessources, setSearchRessources] = useState('')
  const [selectedTags, setSelectedTags] = useState([])
  const [sortRessources, setSortRessources] = useState('asc')

  // Fonction pour normaliser les URLs (enlever accents)
  const normalizeUrl = (str) => {
    return str.toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
  }

  // Détecter si l'URL contient un paramètre radio pour afficher directement la Radio
  useEffect(() => {
    // Chercher le paramètre dans le hash (#radio?radio=funk-radio)
    const hash = window.location.hash
    const queryStartIndex = hash.indexOf('?')
    
    if (queryStartIndex > -1) {
      const queryString = hash.substring(queryStartIndex + 1)
      const params = new URLSearchParams(queryString)
      const radioParam = params.get('radio')
      
      if (radioParam) {
        setShowRadio(true)
      }
    }
  }, [])

  // Scroll en haut quand on change de page
  useEffect(() => {
    // Petit délai pour s'assurer que le DOM est mis à jour
    setTimeout(() => {
      // Pour les sections modales (fixed inset-0 overflow-y-auto)
      const modalContainer = document.querySelector('.fixed.inset-0.overflow-y-auto')
      if (modalContainer) {
        modalContainer.scrollTo(0, 0)
      } else {
        // Pour la page d'accueil
        window.scrollTo(0, 0)
      }
    }, 0)
  }, [selectedCategory, showPyonPixNightcity, showPyonPixCentreVille, showPyonPixPubs, showCoven, showCovenVisualizer, showCovenDVD, showRadio, showLyricsSyncer])

  useEffect(() => {
    const handleHashChange = () => {
      const fullHash = window.location.hash.substring(1)
      const queryIndex = fullHash.indexOf('?')
      const hash = queryIndex > -1 ? fullHash.substring(0, queryIndex) : fullHash
      const hashParams = queryIndex > -1 ? new URLSearchParams(fullHash.substring(queryIndex + 1)) : new URLSearchParams()

      if (hash) {
        if (hash === 'macro-sync') {
          setShowLyricsSyncer(true)
          setShowRadio(false)
          setShowPyonPixNightcity(false)
          setShowPyonPixCentreVille(false)
          setShowPyonPixPubs(false)
          setShowCoven(false)
          setShowCovenVisualizer(false)
          setShowCovenDVD(false)
          setSelectedCategory(null)
          setSelectedReseau(null)
        } else if (hash === 'radio') {
          setShowRadio(true)
          setShowLyricsSyncer(false)
          setShowPyonPixNightcity(false)
          setShowPyonPixCentreVille(false)
          setShowPyonPixPubs(false)
          setShowCoven(false)
          setShowCovenVisualizer(false)
          setShowCovenDVD(false)
          setSelectedCategory(null)
          setSelectedReseau(null)
        } else if (hash === 'pyonpix/nightcity') {
          setShowPyonPixNightcity(true)
          setShowPyonPixCentreVille(false)
          setShowPyonPixPubs(false)
          setShowCoven(false)
          setShowCovenVisualizer(false)
          setShowCovenDVD(false)
          setShowRadio(false)
          setShowLyricsSyncer(false)
          setSelectedCategory(null)
          setSelectedReseau(null)
        } else if (hash === 'pyonpix/centreville') {
          setShowPyonPixCentreVille(true)
          setShowPyonPixNightcity(false)
          setShowPyonPixPubs(false)
          setShowCoven(false)
          setShowCovenVisualizer(false)
          setShowCovenDVD(false)
          setShowRadio(false)
          setShowLyricsSyncer(false)
          setSelectedCategory(null)
          setSelectedReseau(null)
        } else if (hash === 'pyonpix/pubs') {
          setShowPyonPixPubs(true)
          setShowPyonPixNightcity(false)
          setShowPyonPixCentreVille(false)
          setShowCoven(false)
          setShowCovenVisualizer(false)
          setShowCovenDVD(false)
          setShowRadio(false)
          setShowLyricsSyncer(false)
          setSelectedCategory(null)
          setSelectedReseau(null)
        } else if (hash === 'coven' || hash === 'coven/') {
          setShowCoven(true)
          setShowPyonPixNightcity(false)
          setShowPyonPixCentreVille(false)
          setShowPyonPixPubs(false)
          setShowCovenVisualizer(false)
          setShowCovenDVD(false)
          setShowRadio(false)
          setShowLyricsSyncer(false)
          setSelectedCategory(null)
          setSelectedReseau(null)
        } else if (hash === 'coven/visualizer') {
          setShowCovenVisualizer(true)
          setShowCoven(false)
          setShowCovenDVD(false)
          setShowRadio(false)
          setShowLyricsSyncer(false)
          setShowPyonPixNightcity(false)
          setShowPyonPixCentreVille(false)
          setShowPyonPixPubs(false)
          setSelectedCategory(null)
          setSelectedReseau(null)
        } else if (hash === 'coven/dvd') {
          setShowCovenDVD(true)
          setShowCoven(false)
          setShowCovenVisualizer(false)
          setShowRadio(false)
          setShowLyricsSyncer(false)
          setShowPyonPixNightcity(false)
          setShowPyonPixCentreVille(false)
          setShowPyonPixPubs(false)
          setSelectedCategory(null)
          setSelectedReseau(null)
        } else if (hash === 'neolens') {
          const neolens = reseauxData.find(r => r.name === 'Neolens')
          if (neolens) {
            setSelectedCategory(categories.find(cat => cat.title === 'RÉSEAUX'))
            setSelectedReseau(neolens)
            setShowPyonPixNightcity(false)
            setShowPyonPixCentreVille(false)
            setShowPyonPixPubs(false)
            setShowCoven(false)
            setShowCovenVisualizer(false)
            setShowCovenDVD(false)
          }
        } else if (hash === 'holofans') {
          const holofans = reseauxData.find(r => r.name === 'Holofans')
          if (holofans) {
            setSelectedCategory(categories.find(cat => cat.title === 'RÉSEAUX'))
            setSelectedReseau(holofans)
            setShowPyonPixNightcity(false)
            setShowPyonPixCentreVille(false)
            setShowPyonPixPubs(false)
            setShowCoven(false)
            setShowCovenVisualizer(false)
            setShowCovenDVD(false)
          }
        } else if (hash === 'ping') {
          const ping = reseauxData.find(r => r.name === 'Ping')
          if (ping) {
            setSelectedCategory(categories.find(cat => cat.title === 'RÉSEAUX'))
            setSelectedReseau(ping)
            setShowPyonPixNightcity(false)
            setShowPyonPixCentreVille(false)
            setShowPyonPixPubs(false)
            setShowCoven(false)
            setShowCovenVisualizer(false)
            setShowCovenDVD(false)
          }
        } else {
          // Navigation par catégorie
          const category = categories.find(cat => normalizeUrl(cat.title) === hash.toLowerCase())
          if (category) {
            setSelectedCategory(category)
            setShowPyonPixNightcity(false)
            setShowPyonPixCentreVille(false)
            setShowPyonPixPubs(false)
            setShowCoven(false)
            setShowCovenVisualizer(false)
            setShowCovenDVD(false)
            setShowLyricsSyncer(false)
          }
        }
      } else {
        setSelectedCategory(null)
        setSelectedReseau(null)
        setShowPyonPixNightcity(false)
        setShowPyonPixCentreVille(false)
        setShowPyonPixPubs(false)
        setShowCoven(false)
        setShowCovenVisualizer(false)
        setShowCovenDVD(false)
        setShowRadio(false)
        setShowLyricsSyncer(false)
      }
    }

    handleHashChange()
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [reseauxData])

  const datacenters = {
    Chaos: ['Cerberus', 'Louisoix', 'Moogle', 'Omega', 'Phantom', 'Ragnarok', 'Sagittarius', 'Spriggan'],
    Light: ['Alpha', 'Lich', 'Odin', 'Phoenix', 'Raiden', 'Shiva', 'Twintania', 'Zodiark']
  }

  const locations = ['La Coupe', 'Lavandière', 'Brumée', 'Empyrée', 'Shirogane']
  const types = ['Bar', 'Lieu public', 'Nightclub', 'Boutique', 'Studio Photo']

  const annuaire = annuaireData

  const categories = [
    {
      id: 1,
      title: 'ANNUAIRE',
      icon: BookOpen
    },
    {
      id: 2,
      title: 'ARTISTES',
      icon: Music
    },
    {
      id: 3,
      title: 'ÉVÉNEMENTS',
      icon: Calendar
    },
    {
      id: 4,
      title: 'RÉSEAUX',
      icon: Globe
    },
    {
      id: 5,
      title: 'RESSOURCES',
      icon: Download
    }
  ]

  const toggleServer = (server) => {
    setSelectedServers(prev => 
      prev.includes(server) ? prev.filter(s => s !== server) : [...prev, server]
    )
  }

  const toggleLocation = (location) => {
    setSelectedLocations(prev => 
      prev.includes(location) ? prev.filter(l => l !== location) : [...prev, location]
    )
  }

  const toggleType = (type) => {
    setSelectedTypes(prev => 
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    )
  }

  const filteredAnnuaire = annuaire
    .filter(etab => {
      const matchesSearch = etab.name.toLowerCase().includes(searchText.toLowerCase())
      const matchesServer = selectedServers.length === 0 || selectedServers.includes(etab.server)
      const matchesLocation = selectedLocations.length === 0 || selectedLocations.includes(etab.location)
      const matchesType = selectedTypes.length === 0 || etab.types.some(t => selectedTypes.includes(t))
      return matchesSearch && matchesServer && matchesLocation && matchesType
    })
    .sort((a, b) => {
      if (sortAnnuaire === 'asc') {
        return a.name.localeCompare(b.name)
      } else {
        return b.name.localeCompare(a.name)
      }
    })

  return (
    <div className="min-h-screen bg-black flex flex-col relative">
      <HexagonBackground />
      <div className="flex-grow p-8 relative z-10">
        <div className="max-w-7xl mx-auto">
          {!selectedCategory && (
            <>
              <header className="mb-20 text-center">
                <div className="flex flex-col items-center justify-center gap-8">
                  {/* Logo avec effet glow */}
                  <div className="relative group">
                    <div className="absolute inset-0 bg-cyan-500/20 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="relative p-6 rounded-full border-2 border-cyan-500/30 bg-black/50 backdrop-blur-sm">
                      <img 
                        src="media/nexus_logo.png" 
                        alt="Nexus Logo" 
                        className="w-32 h-32 object-contain drop-shadow-[0_0_25px_rgba(6,182,212,0.5)]"
                      />
                    </div>
                  </div>

                  {/* Titre avec effet néon */}
                  <div className="relative">
                    <h1 className="text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-white tracking-[0.2em] mb-4 drop-shadow-[0_0_30px_rgba(6,182,212,0.8)]">
                      NEXUS
                    </h1>
                    
                    {/* Ligne décorative */}
                    <div className="flex items-center justify-center gap-4 mb-4">
                      <div className="h-px w-16 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
                      <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)]"></div>
                      <div className="h-px w-16 bg-gradient-to-r from-transparent via-cyan-500 to-transparent"></div>
                    </div>

                    {/* Slogan */}
                    <p className="text-cyan-400/80 text-sm tracking-[0.3em] uppercase font-light">
                      Final Fantasy XIV // Hub RP Cyber
                    </p>
                  </div>
                </div>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <button
                  key={category.id}
                  onClick={() => {
                    window.location.hash = normalizeUrl(category.title)
                    setSelectedCategory(category)
                  }}
                  className="terminal-card group text-left"
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-white group-hover:text-cyan-400 transition-all duration-300">
                      <Icon className="w-7 h-7" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-white group-hover:text-cyan-100 tracking-wide transition-colors duration-300">
                        {category.title}
                      </h3>
                    </div>
                    <div className="text-gray-600 group-hover:text-cyan-400 transition-all duration-300 text-xs">
                      →
                    </div>
                  </div>
                </button>
              )
            })}

              {/* Bouton RADIO — à côté de RESSOURCES */}
              <button
                onClick={() => { window.location.hash = 'radio'; setShowRadio(true) }}
                className="terminal-card group text-left"
              >
                <div className="flex items-center space-x-4">
                  <div className="text-white group-hover:text-cyan-400 transition-all duration-300">
                    <RadioIcon className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-white group-hover:text-cyan-100 tracking-wide transition-colors duration-300">
                      RADIO
                    </h3>
                  </div>
                  <div className="text-gray-600 group-hover:text-cyan-400 transition-all duration-300 text-xs">
                    →
                  </div>
                </div>
              </button>
              </div>
            </>
          )}

        {selectedCategory && selectedCategory.title === 'ANNUAIRE' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto flex flex-col relative">
            <HexagonBackground />
            <div className="flex-grow relative z-10">
              <div className="max-w-7xl mx-auto p-8 pb-16">
                <button
                onClick={() => {
                  window.location.hash = ''
                  setSelectedCategory(null)
                }}
                className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-all duration-300 mb-8 group"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Retour</span>
              </button>

              <header className="mb-8">
                <div className="text-center mb-8">
                  <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-white tracking-[0.15em] mb-4 drop-shadow-[0_0_20px_rgba(6,182,212,0.6)]">ANNUAIRE</h1>
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/80 shadow-[0_0_8px_rgba(6,182,212,0.6)]"></div>
                    <div className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                  </div>
                  <p className="text-gray-400 text-sm">
                    Pour être ajouté à l'annuaire, créez un ticket sur le Discord
                  </p>
                </div>
                
                <div className="flex gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Rechercher dans l'annuaire..."
                      value={searchText}
                      onChange={(e) => setSearchText(e.target.value)}
                      className="w-full bg-zinc-900/50 border border-zinc-800 text-white pl-12 pr-4 py-4 focus:outline-none focus:border-zinc-600 transition-colors"
                    />
                  </div>
                  <select
                    value={sortAnnuaire}
                    onChange={(e) => setSortAnnuaire(e.target.value)}
                    className="appearance-none bg-zinc-900/50 border border-zinc-800 text-white px-4 py-4 focus:outline-none focus:border-zinc-600 transition-colors cursor-pointer"
                  >
                    <option value="asc">A → Z</option>
                    <option value="desc">Z → A</option>
                  </select>
                </div>

                <div className="mb-6">
                  <div className="flex border-b border-zinc-800 mb-4">
                    <button
                      onClick={() => setActiveTab('servers')}
                      className={`px-6 py-3 text-sm font-medium transition-colors ${
                        activeTab === 'servers'
                          ? 'text-white border-b-2 border-white'
                          : 'text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      Serveurs
                    </button>
                    <button
                      onClick={() => setActiveTab('locations')}
                      className={`px-6 py-3 text-sm font-medium transition-colors ${
                        activeTab === 'locations'
                          ? 'text-white border-b-2 border-white'
                          : 'text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      Lieux
                    </button>
                    <button
                      onClick={() => setActiveTab('types')}
                      className={`px-6 py-3 text-sm font-medium transition-colors ${
                        activeTab === 'types'
                          ? 'text-white border-b-2 border-white'
                          : 'text-gray-500 hover:text-gray-300'
                      }`}
                    >
                      Types
                    </button>
                  </div>

                  <div className="bg-zinc-900/30 border border-zinc-800/50 p-6">
                    {activeTab === 'servers' && (
                      <div>
                        <div className="mb-6">
                          <div className="text-gray-400 text-xs font-bold mb-3 uppercase tracking-wider">Chaos</div>
                          <div className="flex flex-wrap gap-2">
                            {datacenters.Chaos.map(server => (
                              <button
                                key={server}
                                onClick={() => toggleServer(server)}
                                className={`px-4 py-2 text-sm font-medium transition-all ${
                                  selectedServers.includes(server)
                                    ? 'bg-white text-black'
                                    : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700 hover:text-white'
                                }`}
                              >
                                {server}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div className="text-gray-400 text-xs font-bold mb-3 uppercase tracking-wider">Light</div>
                          <div className="flex flex-wrap gap-2">
                            {datacenters.Light.map(server => (
                              <button
                                key={server}
                                onClick={() => toggleServer(server)}
                                className={`px-4 py-2 text-sm font-medium transition-all ${
                                  selectedServers.includes(server)
                                    ? 'bg-white text-black'
                                    : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700 hover:text-white'
                                }`}
                              >
                                {server}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'locations' && (
                      <div className="flex flex-wrap gap-2">
                        {locations.map(location => (
                          <button
                            key={location}
                            onClick={() => toggleLocation(location)}
                            className={`px-4 py-2 text-sm font-medium transition-all ${
                              selectedLocations.includes(location)
                                ? 'bg-white text-black'
                                : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700 hover:text-white'
                            }`}
                          >
                            {location}
                          </button>
                        ))}
                      </div>
                    )}

                    {activeTab === 'types' && (
                      <div className="flex flex-wrap gap-2">
                        {types.map(type => (
                          <button
                            key={type}
                            onClick={() => toggleType(type)}
                            className={`px-4 py-2 text-sm font-medium transition-all ${
                              selectedTypes.includes(type)
                                ? 'bg-white text-black'
                                : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700 hover:text-white'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {(selectedServers.length > 0 || selectedLocations.length > 0 || selectedTypes.length > 0) && (
                  <div className="mt-6 p-4 bg-zinc-900/30 border border-zinc-800/50">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs text-gray-500 uppercase tracking-wider">Filtres actifs</span>
                      <button
                        onClick={() => {
                          setSelectedServers([])
                          setSelectedLocations([])
                          setSelectedTypes([])
                        }}
                        className="text-xs text-gray-500 hover:text-white transition-colors"
                      >
                        Tout effacer
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedServers.map(server => (
                        <button
                          key={server}
                          onClick={() => toggleServer(server)}
                          className="px-3 py-1.5 bg-white text-black text-xs font-medium hover:bg-gray-300 transition-colors flex items-center gap-2"
                        >
                          {server}
                          <span className="text-lg leading-none">&times;</span>
                        </button>
                      ))}
                      {selectedLocations.map(location => (
                        <button
                          key={location}
                          onClick={() => toggleLocation(location)}
                          className="px-3 py-1.5 bg-white text-black text-xs font-medium hover:bg-gray-300 transition-colors flex items-center gap-2"
                        >
                          {location}
                          <span className="text-lg leading-none">&times;</span>
                        </button>
                      ))}
                      {selectedTypes.map(type => (
                        <button
                          key={type}
                          onClick={() => toggleType(type)}
                          className="px-3 py-1.5 bg-white text-black text-xs font-medium hover:bg-gray-300 transition-colors flex items-center gap-2"
                        >
                          {type}
                          <span className="text-lg leading-none">&times;</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </header>

              <div className="text-gray-500 text-sm font-medium mb-6 mt-8">
                {filteredAnnuaire.length} établissement{filteredAnnuaire.length > 1 ? 's' : ''}
              </div>

              <div className="space-y-4">
                {filteredAnnuaire.map(etab => (
                  <div key={etab.id} className="establishment-card">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="flex-shrink-0 w-full md:w-[440px]">
                        {etab.banner ? (
                          <div className="w-full h-[130px] overflow-hidden rounded border border-zinc-800 mb-3">
                            <img 
                              src={etab.banner} 
                              alt={`Bannière ${etab.name}`}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : (
                          <div className="w-full h-[130px] rounded border border-zinc-800/50 bg-gradient-to-br from-zinc-900/50 via-zinc-800/30 to-zinc-900/50 flex items-center justify-center mb-3">
                            <div className="w-20 h-1 bg-gradient-to-r from-cyan-500/30 via-cyan-400/50 to-cyan-500/30"></div>
                          </div>
                        )}
                        {etab.types && etab.types.length > 0 && (
                          <div className="flex gap-2 flex-wrap">
                            {etab.types.map(type => (
                              <span key={type} className="tag">
                                {type}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex-1">
                            <h3 className="text-2xl font-bold text-white mb-3">{etab.name}</h3>
                        
                        <div className="space-y-2">
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm">
                            <div className="flex items-center gap-2">
                              <span className="text-gray-500 text-xs uppercase tracking-wider">{etab.datacenter}</span>
                              <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                              <span className="text-gray-400 font-medium">{etab.server}</span>
                            </div>
                            <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                            <span className="text-gray-400">{etab.location}</span>
                            <span className="w-1 h-1 bg-gray-700 rounded-full"></span>
                            <div className="flex items-center gap-2 text-gray-400">
                              <MapPin className="w-4 h-4" />
                              <span>
                                Secteur {etab.secteur}{etab.annexe ? ' (Annexe)' : ''} - {etab.appartement ? 'Appartement ' : ''}N°{etab.numero}
                              </span>
                            </div>
                          </div>
                          
                          {etab.horaires && (
                            <div className="flex items-start gap-2 text-gray-400 text-sm">
                              <Clock className="w-4 h-4 mt-0.5" />
                              <div>
                                {typeof etab.horaires === 'string' ? (
                                  <span>{etab.horaires}</span>
                                ) : (
                                  <div className="space-y-0.5">
                                    {etab.horaires.map((horaire, index) => (
                                      <div key={index}>
                                        {horaire.jour} {horaire.heures}
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex gap-3">
                        {etab.url && (
                          <a
                            href={etab.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary flex items-center gap-2"
                            title="Site web"
                          >
                            <Globe className="w-4 h-4" />
                          </a>
                        )}
                        {etab.discord && (
                          <a
                            href={etab.discord}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary flex items-center gap-2"
                            title="Discord"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                  </div>
                  </div>
                ))}
                {filteredAnnuaire.length === 0 && (
                  <div className="text-center py-12">
                    <p className="text-gray-500">Aucun établissement trouvé</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        )}

        {selectedCategory && selectedCategory.title === 'ARTISTES' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto flex flex-col relative">
            <HexagonBackground />
            <div className="flex-grow relative z-10">
              <div className="max-w-7xl mx-auto p-8 pb-16">
                <button
                onClick={() => {
                  window.location.hash = ''
                  setSelectedCategory(null)
                }}
                className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-all duration-300 mb-8 group"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Retour</span>
              </button>

              <header className="mb-8">
                <div className="text-center mb-8">
                  <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-white tracking-[0.15em] mb-4 drop-shadow-[0_0_20px_rgba(6,182,212,0.6)]">ARTISTES</h1>
                  <div className="flex items-center justify-center gap-4 mb-4">
                    <div className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/80 shadow-[0_0_8px_rgba(6,182,212,0.6)]"></div>
                    <div className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                  </div>
                  <p className="text-gray-400 text-sm">
                    Pour être ajouté dans les artistes, créez un ticket sur le Discord
                  </p>
                </div>
                
                <div className="flex gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Rechercher un artiste..."
                      value={searchArtiste}
                      onChange={(e) => setSearchArtiste(e.target.value)}
                      className="w-full bg-zinc-900/50 border border-zinc-800 text-white pl-12 pr-4 py-4 focus:outline-none focus:border-zinc-600 transition-colors"
                    />
                  </div>
                  <select
                    value={sortArtistes}
                    onChange={(e) => setSortArtistes(e.target.value)}
                    className="appearance-none bg-zinc-900/50 border border-zinc-800 text-white px-4 py-4 focus:outline-none focus:border-zinc-600 transition-colors cursor-pointer"
                  >
                    <option value="asc">A → Z</option>
                    <option value="desc">Z → A</option>
                  </select>
                </div>
              </header>

              <div className="text-gray-500 text-sm font-medium mb-6">
                {artistesData.filter(artiste => artiste.name.toLowerCase().includes(searchArtiste.toLowerCase())).length} artiste{artistesData.filter(artiste => artiste.name.toLowerCase().includes(searchArtiste.toLowerCase())).length > 1 ? 's' : ''}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {artistesData
                  .filter(artiste => artiste.name.toLowerCase().includes(searchArtiste.toLowerCase()))
                  .sort((a, b) => {
                    if (sortArtistes === 'asc') {
                      return a.name.localeCompare(b.name)
                    } else {
                      return b.name.localeCompare(a.name)
                    }
                  })
                  .map(artiste => (
                    <div key={artiste.id} className="establishment-card">
                      <div className="flex items-start gap-4 mb-4">
                        {artiste.logo && (
                          <img src={artiste.logo} alt={artiste.name} className="h-16 max-w-32 object-contain" />
                        )}
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-white mb-2">{artiste.name}</h3>
                          <p className="text-gray-400 text-sm">{artiste.styleMusical}</p>
                        </div>
                      </div>

                      <div className="flex gap-2 flex-wrap">
                        {artiste.url && (
                          <a
                            href={artiste.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary flex items-center gap-2"
                            title="Site web"
                          >
                            <Globe className="w-4 h-4" />
                          </a>
                        )}
                        {artiste.youtube && (
                          <a
                            href={artiste.youtube}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary flex items-center gap-2"
                            title="YouTube"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                            </svg>
                          </a>
                        )}
                        {artiste.discord && (
                          <a
                            href={artiste.discord}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary flex items-center gap-2"
                            title="Discord"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                              <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z"/>
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
              </div>

              {artistesData.filter(artiste => artiste.name.toLowerCase().includes(searchArtiste.toLowerCase())).length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">Aucun artiste trouvé</p>
                </div>
              )}
              </div>
            </div>
          </div>
        )}

        {selectedCategory && selectedCategory.title === 'RESSOURCES' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto flex flex-col">
            <HexagonBackground />
            <div className="flex-grow relative z-10">
              <div className="max-w-7xl mx-auto p-4 sm:p-8 pb-16">
                <button
                onClick={() => {
                  window.location.hash = ''
                  setSelectedCategory(null)
                }}
                className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-all duration-300 mb-8 group"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Retour</span>
              </button>

              <header className="mb-8">
                <div className="text-center mb-8">
                  <h1 className="text-3xl sm:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-white tracking-[0.15em] mb-4 drop-shadow-[0_0_20px_rgba(6,182,212,0.6)]">RESSOURCES</h1>
                  <div className="flex items-center justify-center gap-4">
                    <div className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/80 shadow-[0_0_8px_rgba(6,182,212,0.6)]"></div>
                    <div className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                  </div>
                </div>
                
                <div className="flex gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                    <input
                      type="text"
                      placeholder="Rechercher une ressource..."
                      value={searchRessources}
                      onChange={(e) => setSearchRessources(e.target.value)}
                      className="w-full bg-zinc-900/50 border border-zinc-800 text-white pl-12 pr-4 py-4 focus:outline-none focus:border-zinc-600 transition-colors"
                    />
                  </div>
                  <select
                    value={sortRessources}
                    onChange={(e) => setSortRessources(e.target.value)}
                    className="appearance-none bg-zinc-900/50 border border-zinc-800 text-white px-4 py-4 focus:outline-none focus:border-zinc-600 transition-colors cursor-pointer"
                  >
                    <option value="asc">A → Z</option>
                    <option value="desc">Z → A</option>
                  </select>
                </div>

                <div className="mb-6">
                  <div className="text-gray-400 text-xs font-bold mb-3 uppercase tracking-wider">Filtrer par tag</div>
                  <div className="flex flex-wrap gap-2">
                    {['PyonPix', 'Meuble', 'Meuble de jardin', 'Mascotte', 'Utilitaire', 'Jeu de rôle'].map(tag => (
                      <button
                        key={tag}
                        onClick={() => {
                          if (selectedTags.includes(tag)) {
                            setSelectedTags(selectedTags.filter(t => t !== tag))
                          } else {
                            setSelectedTags([...selectedTags, tag])
                          }
                        }}
                        className={`px-4 py-2 text-sm font-medium transition-all ${
                          selectedTags.includes(tag)
                            ? 'bg-white text-black'
                            : 'bg-zinc-800 text-gray-400 hover:bg-zinc-700 hover:text-white'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </header>

              {(() => {
                const ressourcesData = [
                  {
                    title: 'Système FFXIV',
                    description: 'Création de fiches de personnage, livre de règles et installation de MasterEvent.',
                    url: './systeme-de-des.html',
                    tags: ['Jeu de rôle', 'Utilitaire'],
                    icon: Dices
                  },
                  {
                    title: 'PyonPix: Night City',
                    description: 'Timelapse 24h de Night City synchronisé avec l\'heure UTC+1',
                    url: '#pyonpix/nightcity',
                    tags: ['PyonPix'],
                    isInternal: true,
                    requiresPyonPix: true
                  },
                  {
                    title: 'PyonPix: Night City - Centre ville',
                    description: 'Boucle vidéo montrant le centre ville de Night City',
                    url: '#pyonpix/centreville',
                    tags: ['PyonPix'],
                    isInternal: true,
                    requiresPyonPix: true
                  },
                  {
                    title: 'PyonPix: Cyberpunk - Pubs',
                    description: 'Boucle vidéo montrant les pubs de Cyberpunk 2077',
                    url: '#pyonpix/pubs',
                    tags: ['PyonPix'],
                    isInternal: true,
                    requiresPyonPix: true
                  },
                  {
                    title: 'Macro Sync',
                    description: 'Outil pour synchroniser des paroles avec une musique et exporter en macro FFXIV',
                    url: '#macro-sync',
                    tags: ['Utilitaire'],
                    isInternal: true
                  },
                  {
                    title: 'Cyberpunk - Paysages magiques',
                    description: 'Mod modifiant les paysages magiques du jeu au profit de paysages du jeu Cyberpunk 2077',
                    url: 'https://heliosphere.app/mod/wnpyxb0ht96rfd85xzd3gqpgs0',
                    tags: ['Meuble']
                  },
                  {
                    title: '25th Hour - Distributeur',
                    description: 'Distributeur pour la boisson énergisante au café 25th Hour',
                    url: 'https://heliosphere.app/mod/va3w4snr550hfdpef5qtyqdpq8',
                    tags: ['Meuble de jardin']
                  },
                  {
                    title: '25th Hour - Canette',
                    description: 'Canette de la boisson énergisante au café 25th Hour',
                    url: 'https://heliosphere.app/mod/wyea6wmr990gf66fdcsq1q9a70',
                    tags: ['Mascotte']
                  },
                  {
                    title: 'Listingway',
                    description: 'Importez votre fichier .txt Remakeplace et obtenez une estimation du prix de vos meubles et où les acheter',
                    url: 'https://obsidian-chrome.github.io/listingway/',
                    tags: ['Utilitaire']
                  }
                ]

                const filteredRessources = ressourcesData
                  .filter(ressource => {
                    const matchesSearch = searchRessources === '' || 
                      ressource.title.toLowerCase().includes(searchRessources.toLowerCase()) ||
                      ressource.description.toLowerCase().includes(searchRessources.toLowerCase())
                    
                    const matchesTags = selectedTags.length === 0 || 
                      selectedTags.some(tag => ressource.tags.includes(tag))
                    
                    return matchesSearch && matchesTags
                  })
                  .sort((a, b) => {
                    if (sortRessources === 'asc') {
                      return a.title.localeCompare(b.title)
                    } else {
                      return b.title.localeCompare(a.title)
                    }
                  })

                return (
                  <div className="space-y-4 max-w-3xl">
                    <div className="text-gray-500 text-sm font-medium mb-6">
                      {filteredRessources.length} ressource{filteredRessources.length > 1 ? 's' : ''}
                    </div>

                    {filteredRessources.length === 0 ? (
                      <div className="text-center py-12">
                        <p className="text-gray-400">Aucune ressource trouvée</p>
                      </div>
                    ) : (
                      filteredRessources.map((ressource, index) => (
                        <a
                          key={index}
                          href={ressource.url}
                          id={ressource.id}
                          {...(ressource.isInternal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                          className="block bg-zinc-900/50 border border-zinc-800 p-4 hover:border-zinc-700 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            {ressource.icon ? (
                              <ressource.icon className="w-6 h-6 text-white flex-shrink-0" />
                            ) : ressource.tags.includes('PyonPix') ? (
                              <Monitor className="w-6 h-6 text-white flex-shrink-0" />
                            ) : ressource.title === 'Listingway' ? (
                              <ExternalLink className="w-6 h-6 text-white flex-shrink-0" />
                            ) : (
                              <Download className="w-6 h-6 text-white flex-shrink-0" />
                            )}
                            <div className="flex-1">
                              <h3 className="text-white font-semibold">{ressource.title}</h3>
                              <p className="text-gray-400 text-sm mb-2">{ressource.description}</p>
                              {ressource.tags.length > 0 && (
                                <div className="flex flex-wrap gap-1 mb-2">
                                  {ressource.tags.map(tag => (
                                    <span key={tag} className="inline-block bg-zinc-800 text-gray-300 text-xs px-2 py-1 rounded">{tag}</span>
                                  ))}
                                </div>
                              )}
                              {ressource.requiresPyonPix && (
                                <div className="text-xs text-cyan-400/80 mt-2 pt-2 border-t border-zinc-800/50">
                                  <span className="opacity-60">PRÉREQUIS //</span> Nécessite le plugin{' '}
                                  <button
                                    onClick={(e) => {
                                      e.preventDefault()
                                      e.stopPropagation()
                                      navigator.clipboard.writeText('https://raw.githubusercontent.com/priprii/FFXIVPlugins/main/repo.json')
                                      setShowCopyNotification(true)
                                      setTimeout(() => setShowCopyNotification(false), 4000)
                                    }}
                                    className="inline-flex items-center px-2 py-0.5 bg-cyan-500/20 border border-cyan-500/40 rounded text-cyan-300 hover:bg-cyan-500/30 hover:border-cyan-500/60 transition-all"
                                  >
                                    PyonPix
                                  </button>
                                  {' '}par Pyon
                                </div>
                              )}
                            </div>
                          </div>
                        </a>
                      ))
                    )}
                  </div>
                )
              })()}
              </div>
            </div>
          </div>
        )}

        {selectedCategory && selectedCategory.title === 'ÉVÉNEMENTS' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto flex flex-col relative">
            <HexagonBackground />
            <div className="flex-grow relative z-10">
              <div className="max-w-7xl mx-auto p-8 pb-16">
                <button
                  onClick={() => {
                    window.location.hash = ''
                    setSelectedCategory(null)
                  }}
                  className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-all duration-300 mb-8 group"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Retour</span>
                </button>

                <header className="mb-8 text-center">
                  <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-white tracking-[0.15em] mb-4 drop-shadow-[0_0_20px_rgba(6,182,212,0.6)]">ÉVÉNEMENTS</h1>
                  <div className="flex items-center justify-center gap-4">
                    <div className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/80 shadow-[0_0_8px_rgba(6,182,212,0.6)]"></div>
                    <div className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                  </div>
                </header>

                <EventFilters 
                  filters={eventFilters}
                  onFiltersChange={setEventFilters}
                />

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-0 lg:h-[700px]">
                  <div className="lg:col-span-2 h-full">
                    <MonthCalendar 
                      events={eventsData} 
                      filters={eventFilters}
                      onDayClick={(events, date) => {
                        setSelectedDayEvents(events)
                        setSelectedEventDate(date)
                      }}
                    />
                  </div>
                  <div className="lg:col-span-1 h-full">
                    <EventsCalendar 
                      events={eventsData}
                      filters={eventFilters}
                      onEventClick={(event) => setSelectedEventDetail(event)}
                    />
                  </div>
                </div>
                
                {selectedDayEvents && (
                  <EventModal
                    events={selectedDayEvents}
                    date={selectedEventDate}
                    onClose={() => {
                      setSelectedDayEvents(null)
                      setSelectedEventDate(null)
                    }}
                    onEventClick={(event) => {
                      setSelectedEventDetail(event)
                    }}
                  />
                )}
                
                {selectedEventDetail && (
                  <EventDetailModal
                    event={selectedEventDetail}
                    onClose={() => setSelectedEventDetail(null)}
                  />
                )}
              </div>
            </div>
          </div>
        )}

        {selectedCategory && selectedCategory.title === 'RÉSEAUX' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto flex flex-col relative">
            <HexagonBackground />
            <div className="flex-grow relative z-10">
              <div className="max-w-7xl mx-auto p-8 pb-16">
                <button
                onClick={() => {
                  window.location.hash = ''
                  setSelectedCategory(null)
                }}
                className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-all duration-300 mb-8 group"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Retour</span>
              </button>

              <div className="text-center mb-8">
                <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-white tracking-[0.15em] mb-4 drop-shadow-[0_0_20px_rgba(6,182,212,0.6)]">RÉSEAUX</h1>
                <div className="flex items-center justify-center gap-4">
                  <div className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-500/80 shadow-[0_0_8px_rgba(6,182,212,0.6)]"></div>
                  <div className="h-px w-12 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
                </div>
              </div>

              <div className="text-gray-500 text-sm font-medium mb-6">
                {reseauxData.length} réseau{reseauxData.length > 1 ? 'x' : ''}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {reseauxData.map(reseau => (
                  <button
                    key={reseau.id}
                    onClick={() => {
                      setSelectedReseau(reseau)
                      window.location.hash = reseau.name.toLowerCase()
                    }}
                    className="bg-zinc-900/50 border border-zinc-800 p-6 hover:border-zinc-700 transition-colors text-left w-full"
                  >
                    <div className="flex flex-col items-center text-center gap-4">
                      <img src={reseau.logo} alt={reseau.name} className="h-12 max-w-24 object-contain" />
                      <div>
                        <h3 className="text-xl font-bold text-white">{reseau.name}</h3>
                        {reseau.equivalent && (
                          <p className="text-gray-500 text-xs mt-1">({reseau.equivalent})</p>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm">{reseau.description}</p>
                      <p className="text-blue-400 text-xs mt-2">Créer un post →</p>
                    </div>
                  </button>
                ))}
              </div>

              {reseauxData.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500">Aucun réseau disponible pour le moment</p>
                </div>
              )}
              </div>
            </div>
          </div>
        )}

        {selectedReseau && selectedReseau.name === 'Neolens' && (
          <NeolensGenerator
            neolensPost={neolensPost}
            setNeolensPost={setNeolensPost}
            onBack={() => {
              setSelectedReseau(null)
              window.location.hash = 'reseaux'
            }}
            isDragging={isDragging}
            setIsDragging={setIsDragging}
            dragStart={dragStart}
            setDragStart={setDragStart}
            isDraggingAvatar={isDraggingAvatar}
            setIsDraggingAvatar={setIsDraggingAvatar}
            dragStartAvatar={dragStartAvatar}
            setDragStartAvatar={setDragStartAvatar}
            showComments={showComments}
            setShowComments={setShowComments}
            showMentions={showMentions}
            setShowMentions={setShowMentions}
          />
        )}

        {selectedReseau && selectedReseau.name === 'Holofans' && (
          <HolofansGenerator
            holofansPost={holofansPost}
            setHolofansPost={setHolofansPost}
            onBack={() => {
              setSelectedReseau(null)
              window.location.hash = 'reseaux'
            }}
            isDragging={isDragging}
            setIsDragging={setIsDragging}
            dragStart={dragStart}
            setDragStart={setDragStart}
            isDraggingAvatar={isDraggingAvatar}
            setIsDraggingAvatar={setIsDraggingAvatar}
            dragStartAvatar={dragStartAvatar}
            setDragStartAvatar={setDragStartAvatar}
            showComments={showComments}
            setShowComments={setShowComments}
          />
        )}

        {selectedReseau && selectedReseau.name === 'Ping' && (
          <PingGenerator
            pingPost={pingPost}
            setPingPost={setPingPost}
            onBack={() => {
              setSelectedReseau(null)
              window.location.hash = 'reseaux'
            }}
            isDragging={isDragging}
            setIsDragging={setIsDragging}
            dragStart={dragStart}
            setDragStart={setDragStart}
            isDraggingAvatar={isDraggingAvatar}
            setIsDraggingAvatar={setIsDraggingAvatar}
            dragStartAvatar={dragStartAvatar}
            setDragStartAvatar={setDragStartAvatar}
            showComments={showComments}
            setShowComments={setShowComments}
          />
        )}

        {selectedCategory && selectedCategory.title !== 'ANNUAIRE' && selectedCategory.title !== 'ARTISTES' && selectedCategory.title !== 'ÉVÉNEMENTS' && selectedCategory.title !== 'RÉSEAUX' && selectedCategory.title !== 'RESSOURCES' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto flex flex-col relative">
            <HexagonBackground />
            <div className="flex-grow relative z-10">
              <div className="max-w-7xl mx-auto p-8 pb-16">
                <button
                onClick={() => {
                  window.location.hash = ''
                  setSelectedCategory(null)
                }}
                className="flex items-center space-x-2 text-gray-400 hover:text-cyan-400 transition-all duration-300 mb-8 group"
              >
                <ArrowLeft className="w-5 h-5" />
                <span>Retour</span>
              </button>
                <h1 className="text-4xl font-bold text-white mb-6">{selectedCategory.title}</h1>
              <div className="text-center py-12">
                <p className="text-gray-500">Aucun contenu disponible pour le moment</p>
              </div>
              </div>
            </div>
          </div>
        )}

        {showPyonPixNightcity && (
          <PyonPixNightcity
            onBack={() => {
              setShowPyonPixNightcity(false)
              window.location.hash = ''
            }}
          />
        )}

        {showPyonPixCentreVille && (
          <PyonPixCentreVille
            onBack={() => {
              setShowPyonPixCentreVille(false)
              window.location.hash = ''
            }}
          />
        )}

        {showPyonPixPubs && (
          <PyonPixPubs
            onBack={() => {
              setShowPyonPixPubs(false)
              window.location.hash = ''
            }}
          />
        )}

        {showCoven && (
          <Coven />
        )}

        {showCovenVisualizer && (
          <Visualizer
            onBack={() => {
              setShowCovenVisualizer(false)
              window.location.hash = 'coven'
            }}
          />
        )}

        {showCovenDVD && (
          <CovenDVD />
        )}

        {showRadio && (
          <Radio
            onBack={() => {
              setShowRadio(false)
              window.location.hash = ''
            }}
          />
        )}

        {showLyricsSyncer && (
          <LyricsSyncer />
        )}

        </div>
      </div>

      {/* Notification toast pour la copie */}
      {showCopyNotification && (
        <div className="fixed bottom-8 right-8 z-[100] transition-all duration-300 ease-out">
          <div className="bg-zinc-900 border border-cyan-500/40 rounded-lg p-4 shadow-[0_0_30px_rgba(6,182,212,0.3)] backdrop-blur-sm min-w-[280px]">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-5 h-5 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center mt-0.5">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-cyan-400">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              </div>
              <div className="flex-1">
                <h4 className="text-white font-semibold text-sm mb-1">Lien copié dans le presse-papier</h4>
                <p className="text-gray-400 text-xs">
                  Collez ce lien dans<br />
                  <span className="text-cyan-400">Dalamud &gt; Settings &gt; Experimental</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {!selectedReseau && !showPyonPixNightcity && !showPyonPixCentreVille && !showPyonPixPubs && !showCoven && !showCovenVisualizer && !showCovenDVD && !showRadio && !showLyricsSyncer && <Footer />}
    </div>
  )
}

export default App

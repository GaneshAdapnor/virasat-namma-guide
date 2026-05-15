import { TextToSpeech } from "@capacitor-community/text-to-speech"
import { useState, useEffect, useRef } from 'react'
import './index.css'
import {
  MapPin, QrCode, Headphones, CheckSquare, Grid, Calendar, Heart, MoreHorizontal,
  Home, Map, User, Bell, Search, ChevronRight, ChevronLeft, Settings2,
  Wifi, Battery, Navigation, Mic, List,
  Clock, Star, Download, Globe, HelpCircle, Info, LogOut,
  ParkingCircle, Utensils, UserCheck, SkipBack, SkipForward, Play, Pause,
  RotateCcw, Accessibility, X, Phone, Mail, MessageCircle, ShieldCheck, FileText
} from 'lucide-react'

// ─── DATA ───────────────────────────────────────────────────────────────────
const allPlaces = [
  { id: 1, name: 'Hampi Heritage Site',      loc: 'Koppal, Karnataka',        dist: '2.1 km', img: 'hampi',  cat: 'Temples',        fee: '₹40 / ₹600', time: '6:00 AM – 6:00 PM', season: 'Oct–Mar' },
  { id: 2, name: 'Badami Caves',              loc: 'Bagalkote, Karnataka',     dist: '3.8 km', img: 'badami', cat: 'Caves',           fee: '₹25 / ₹300', time: '8:00 AM – 5:30 PM', season: 'Nov–Feb' },
  { id: 3, name: 'Aihole Temples',            loc: 'Bagalkote, Karnataka',     dist: '5.2 km', img: 'aihole', cat: 'Temples',         fee: '₹15 / ₹200', time: '6:00 AM – 6:00 PM', season: 'Oct–Feb' },
  { id: 4, name: 'Gokarna Mahabaleshwar',     loc: 'Uttara Kannada, Karnataka',dist: '7.4 km', img: 'gokarna',cat: 'Temples',         fee: 'Free',        time: '5:00 AM – 9:00 PM', season: 'Nov–Mar' },
  { id: 5, name: 'Belur Chennakeshava',       loc: 'Hassan, Karnataka',        dist: '12.3 km',img: 'belur',  cat: 'Temples',         fee: 'Free',        time: '7:00 AM – 8:00 PM', season: 'All Year' },
  { id: 6, name: 'Chitradurga Fort',          loc: 'Chitradurga, Karnataka',   dist: '15.1 km',img: 'hampi',  cat: 'Fort & Palaces',  fee: '₹20 / ₹200', time: '6:00 AM – 6:00 PM', season: 'Oct–Feb' },
  { id: 7, name: 'Mysore Palace',             loc: 'Mysuru, Karnataka',        dist: '18.4 km',img: 'badami', cat: 'Fort & Palaces',  fee: '₹70 / ₹200', time: '10:00 AM – 5:30 PM',season: 'All Year' },
  { id: 8, name: 'Indian Music Museum',       loc: 'Bengaluru, Karnataka',     dist: '21.0 km',img: 'aihole', cat: 'Museums',         fee: '₹50 / ₹100', time: '9:00 AM – 5:00 PM', season: 'All Year' },
]

const placeImgUrls: Record<string, string> = {
  hampi:  'https://picsum.photos/seed/hampi-temple/640/400',
  badami: 'https://picsum.photos/seed/badami-caves/640/400',
  aihole: 'https://picsum.photos/seed/aihole-ruins/640/400',
  gokarna:'https://picsum.photos/seed/gokarna-coast/640/400',
  belur:  'https://picsum.photos/seed/belur-temple/640/400',
}

const eventImgUrls: Record<string, string> = {
  'Hampi Utsav':       'https://picsum.photos/seed/hampi-festival/640/400',
  'Heritage Walk':     'https://picsum.photos/seed/heritage-walk/640/400',
  'Cultural Night':    'https://picsum.photos/seed/cultural-night/640/400',
  'Folk Art Festival': 'https://picsum.photos/seed/folk-art/640/400',
  'Temple Run 5K':     'https://picsum.photos/seed/temple-run/640/400',
}

const placeColors: Record<string, string> = {
  hampi: '#C4A882', badami: '#B8956A', aihole: '#D4B896', gokarna: '#8AB5A0', belur: '#C9A96E'
}

const langs = ['English', 'ಕನ್ನಡ (Kannada)', 'हिन्दी (Hindi)', 'தமிழ் (Tamil)', 'తెలుగు (Telugu)']

const events = [
  { name: 'Hampi Utsav',      date: 'Nov 3–5, 2024',  img: 'hampi',  loc: 'Hampi, Karnataka' },
  { name: 'Heritage Walk',    date: 'Oct 15, 2024',   img: 'badami', loc: 'Badami, Karnataka' },
  { name: 'Cultural Night',   date: 'Oct 20, 2024',   img: 'aihole', loc: 'Mysuru, Karnataka' },
  { name: 'Folk Art Festival',date: 'Dec 1–3, 2024',  img: 'gokarna',loc: 'Dharwad, Karnataka' },
  { name: 'Temple Run 5K',    date: 'Nov 18, 2024',   img: 'belur',  loc: 'Belur, Karnataka' },
]

const playlist = [
  { name: 'Introduction',       dur: '5:20', place: 'Hampi Heritage Site' },
  { name: 'Virupaksha Temple',  dur: '4:45', place: 'Hampi Heritage Site' },
  { name: 'Vittala Temple',     dur: '6:10', place: 'Hampi Heritage Site' },
  { name: 'Royal Enclosure',    dur: '3:50', place: 'Hampi Heritage Site' },
  { name: 'Elephant Stables',   dur: '2:55', place: 'Hampi Heritage Site' },
]

// ─── TYPES ──────────────────────────────────────────────────────────────────
type Screen =
  | 'home' | 'nearby' | 'place' | 'qr' | 'audio' | 'language'
  | 'map' | 'checkin' | 'favourites' | 'profile' | 'categories'
  | 'events' | 'search' | 'settings' | 'help' | 'about' | 'checkins'

// ─── SHARED COMPONENTS ───────────────────────────────────────────────────────
function StatusBar({ dark = false }: { dark?: boolean }) {
  const [time, setTime] = useState(() => {
    const now = new Date()
    return now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false })
  })

  useEffect(() => {
    const id = setInterval(() => {
      const now = new Date()
      setTime(now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false }))
    }, 10000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className={`status-bar${dark ? ' dark' : ''}`}
      style={dark ? { position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10 } : {}}>
      <span>{time}</span>
      <div className="status-icons">
        <Wifi size={13} />
        <Battery size={13} />
      </div>
    </div>
  )
}

function BottomNav({ current, go }: { current: string; go: (s: Screen) => void }) {
  return (
    <nav className="bottom-nav">
      {([
        { id: 'home',       icon: Home,  label: 'Home'       },
        { id: 'map',        icon: Map,   label: 'Map'        },
        { id: 'favourites', icon: Heart, label: 'Favourites' },
        { id: 'profile',    icon: User,  label: 'Profile'    },
      ] as const).map(({ id, icon: Icon, label }) => (
        <button key={id}
          className={`nav-item${current === id ? ' active' : ''}`}
          onClick={() => go(id)}>
          <Icon size={20} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  )
}

function AppHeader({ title, onBack, right }: { title: string; onBack: () => void; right?: React.ReactNode }) {
  return (
    <div className="app-header">
      <button className="back-btn" onClick={onBack}><ChevronLeft size={22} /></button>
      <span className="page-title">{title}</span>
      <div style={{ width: 22 }}>{right}</div>
    </div>
  )
}

function PlaceImg({ id, className, style }: { id: string; className?: string; style?: React.CSSProperties }) {
  const url = placeImgUrls[id] || placeImgUrls['hampi']
  const color = placeColors[id] || '#C4A882'
  return (
    <img
      src={url}
      className={className}
      style={{ objectFit: 'cover', background: color, ...style }}
      alt={id}
      loading="lazy"
      onError={(e) => {
        const t = e.currentTarget
        t.onerror = null
        t.style.background = `linear-gradient(135deg, ${color} 0%, ${color}99 100%)`
        t.src = ''
      }}
    />
  )
}

function MapSVG({ mini = false }: { mini?: boolean }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 390 300"
      preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute', inset: 0 }}>
      <rect width="390" height="300" fill="#E8F4E8" />
      <line x1="0" y1="150" x2="390" y2="150" stroke="#fff" strokeWidth={mini ? 12 : 14} />
      <line x1="0" y1="150" x2="390" y2="150" stroke="#F5D9A0" strokeWidth={mini ? 8 : 10} />
      <line x1="195" y1="0" x2="195" y2="300" stroke="#fff" strokeWidth={mini ? 10 : 12} />
      <line x1="195" y1="0" x2="195" y2="300" stroke="#F5D9A0" strokeWidth={mini ? 6 : 8} />
      <line x1="0" y1="80" x2="390" y2="210" stroke="#fff" strokeWidth={7} />
      <line x1="0" y1="80" x2="390" y2="210" stroke="#F5D9A0" strokeWidth={4} />
      <line x1="390" y1="60" x2="50" y2="260" stroke="#fff" strokeWidth={6} />
      <line x1="390" y1="60" x2="50" y2="260" stroke="#F5D9A0" strokeWidth={3} />
      {[[20,20,120,110],[150,20,100,100],[270,20,110,110],[20,175,120,110],[150,175,100,110],[270,175,110,110]].map(([x,y,w,h],i)=>(
        <rect key={i} x={x} y={y} width={w} height={h} rx={4} fill="#D4E8D4" stroke="#C0D8C0" strokeWidth={1}/>
      ))}
      <ellipse cx="310" cy="240" rx="55" ry="35" fill="#B8D4E8" opacity={0.7}/>
      {!mini && <text x="16" y="290" fill="#888" fontSize="11" fontFamily="Arial">Google Maps</text>}
    </svg>
  )
}

// ─── 1. HOME ─────────────────────────────────────────────────────────────────
function HomeScreen({ go, favs, toggleFav }: {
  go: (s: Screen, p?: any) => void
  favs: Set<number>
  toggleFav: (id: number) => void
}) {
  return (
    <div className="screen">
      <div className="screen-scroll">
        {/* App Bar */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 20px 6px', background:'var(--bg)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:38, height:38, background:'var(--primary)', borderRadius:11, display:'flex', alignItems:'center', justifyContent:'center' }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none">
                <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" fill="white" opacity={0.9}/>
                <path d="M12 8v8M8 10l4-2 4 2" stroke="var(--primary)" strokeWidth={1.5}/>
              </svg>
            </div>
            <div>
              <div style={{ fontSize:15, fontWeight:800, color:'var(--text)', lineHeight:1.1 }}>Virasat</div>
              <div style={{ fontSize:11, color:'var(--text-secondary)', fontWeight:500 }}>Namma Guide</div>
            </div>
          </div>
          <button style={{ background:'none', border:'none', cursor:'pointer', position:'relative', padding:4 }}
            onClick={() => go('search')}>
            <Bell size={22} color="var(--text)" />
            <div style={{ position:'absolute', top:2, right:2, width:8, height:8, background:'#E53935', borderRadius:'50%' }}/>
          </button>
        </div>

        {/* Hero */}
        <div className="hero">
          <PlaceImg id="hampi" style={{ width:'100%', height:195, borderRadius:0 }} />
          <div className="hero-overlay">
            <div className="hero-title">Discover. Explore.<br/>Preserve.</div>
            <div className="hero-subtitle">Hidden Heritage of Karnataka</div>
          </div>
        </div>

        {/* Search bar */}
        <div className="search-bar" onClick={() => go('search')} style={{ cursor:'pointer' }}>
          <Search size={16} color="var(--text-secondary)" />
          <input placeholder="Search heritage places..." readOnly style={{ cursor:'pointer' }} />
        </div>

        {/* Quick Actions Row 1 */}
        <div className="icon-grid">
          {([
            { icon: MapPin,      label:'Nearby Places', color:'#4CAF50', bg:'#E8F5E9', screen:'nearby'    },
            { icon: QrCode,      label:'Scan QR',       color:'#1976D2', bg:'#E3F2FD', screen:'qr'        },
            { icon: Headphones,  label:'Audio Guides',  color:'#E64A19', bg:'#FBE9E7', screen:'audio'     },
            { icon: CheckSquare, label:'Check-In',      color:'#388E3C', bg:'#E8F5E9', screen:'checkin'   },
          ] as const).map(({ icon: Icon, label, color, bg, screen }) => (
            <button key={label} className="icon-item" onClick={() => go(screen)}>
              <div className="icon-circle" style={{ background: bg }}><Icon size={22} color={color} /></div>
              <span className="icon-label">{label}</span>
            </button>
          ))}
        </div>

        {/* Quick Actions Row 2 */}
        <div className="icon-grid" style={{ paddingTop:4 }}>
          {([
            { icon: Grid,          label:'Categories', color:'#7B1FA2', bg:'#F3E5F5', screen:'categories' },
            { icon: Calendar,      label:'Events',     color:'#F57C00', bg:'#FFF3E0', screen:'events'     },
            { icon: Heart,         label:'Favourites', color:'#C62828', bg:'#FFEBEE', screen:'favourites' },
            { icon: MoreHorizontal,label:'More',       color:'#455A64', bg:'#ECEFF1', screen:'settings'   },
          ] as const).map(({ icon: Icon, label, color, bg, screen }) => (
            <button key={label} className="icon-item" onClick={() => go(screen)}>
              <div className="icon-circle" style={{ background: bg }}><Icon size={22} color={color} /></div>
              <span className="icon-label">{label}</span>
            </button>
          ))}
        </div>

        {/* Nearby Places */}
        <div className="section-header">
          <span className="section-title">Nearby Places</span>
          <button className="section-link" onClick={() => go('nearby')}>See All</button>
        </div>
        {allPlaces.slice(0,3).map(p => (
          <div key={p.id} className="place-item" onClick={() => go('place', p)}>
            <PlaceImg id={p.img} className="place-thumb" />
            <div className="place-info">
              <div className="place-name">{p.name}</div>
              <div className="place-loc">{p.loc}</div>
              <div className="place-dist">{p.dist}</div>
            </div>
            <button className={`heart-btn${favs.has(p.id) ? ' active':''}`}
              onClick={e => { e.stopPropagation(); toggleFav(p.id) }}>
              <Heart size={18} fill={favs.has(p.id) ? '#E53935':'none'} />
            </button>
          </div>
        ))}

        {/* Events */}
        <div className="section-header">
          <span className="section-title">Upcoming Events</span>
          <button className="section-link" onClick={() => go('events')}>See All</button>
        </div>
        <div className="events-scroll">
          {events.slice(0,3).map(ev => (
            <div key={ev.name} className="event-card" onClick={() => go('events')} style={{ cursor:'pointer' }}>
              <PlaceImg id={ev.img} className="event-img" style={{ height:88, width:'100%', borderRadius:0 }} />
              <div className="event-info">
                <div className="event-name">{ev.name}</div>
                <div className="event-date">{ev.date}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ height:12 }}/>
      </div>
      <BottomNav current="home" go={go} />
    </div>
  )
}

// ─── 2. SEARCH ───────────────────────────────────────────────────────────────
function SearchScreen({ go, favs, toggleFav }: {
  go: (s: Screen, p?: any) => void
  favs: Set<number>
  toggleFav: (id: number) => void
}) {
  const [query, setQuery] = useState('')
  const results = query.trim()
    ? allPlaces.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.loc.toLowerCase().includes(query.toLowerCase()) ||
        p.cat.toLowerCase().includes(query.toLowerCase()))
    : allPlaces

  return (
    <div className="screen">
      <div style={{ padding:'12px 16px', background:'var(--bg)', display:'flex', alignItems:'center', gap:10 }}>
        <button style={{ background:'none', border:'none', cursor:'pointer' }} onClick={() => go('home')}>
          <ChevronLeft size={22} color="var(--text)" />
        </button>
        <div className="search-bar" style={{ margin:0, flex:1 }}>
          <Search size={16} color="var(--text-secondary)" />
          <input
            placeholder="Search heritage places..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoFocus
          />
          {query && (
            <button style={{ background:'none', border:'none', cursor:'pointer' }} onClick={() => setQuery('')}>
              <X size={16} color="var(--text-secondary)" />
            </button>
          )}
        </div>
      </div>

      {query === '' && (
        <div style={{ padding:'6px 20px 10px' }}>
          <div style={{ fontSize:12, color:'var(--text-secondary)', fontWeight:600, marginBottom:8 }}>POPULAR SEARCHES</div>
          {['Hampi','Badami Caves','Mysore Palace','Gokarna'].map(tag => (
            <button key={tag} onClick={() => setQuery(tag)}
              style={{ marginRight:8, marginBottom:8, background:'#fff', border:'1px solid var(--border)', borderRadius:20, padding:'5px 14px', fontSize:13, color:'var(--text)', cursor:'pointer' }}>
              {tag}
            </button>
          ))}
        </div>
      )}

      <div className="screen-scroll" style={{ background:'#fff' }}>
        {results.length === 0 ? (
          <div style={{ textAlign:'center', padding:'50px 20px', color:'var(--text-secondary)' }}>
            <Search size={40} color="#ddd" />
            <div style={{ marginTop:12, fontSize:15, fontWeight:600 }}>No results for "{query}"</div>
          </div>
        ) : (
          results.map(p => (
            <div key={p.id} className="place-item" onClick={() => go('place', p)}>
              <PlaceImg id={p.img} className="place-thumb" />
              <div className="place-info">
                <div className="place-name">{p.name}</div>
                <div className="place-loc">{p.loc}</div>
                <div className="place-dist" style={{ color:'var(--primary)', fontWeight:500 }}>{p.cat}</div>
              </div>
              <button className={`heart-btn${favs.has(p.id) ? ' active':''}`}
                onClick={e => { e.stopPropagation(); toggleFav(p.id) }}>
                <Heart size={18} fill={favs.has(p.id) ? '#E53935':'none'} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

// ─── 3. NEARBY ───────────────────────────────────────────────────────────────
function NearbyScreen({ go, favs, toggleFav }: {
  go: (s: Screen, p?: any) => void
  favs: Set<number>
  toggleFav: (id: number) => void
}) {
  return (
    <div className="screen">
      <AppHeader title="Nearby Places" onBack={() => go('home')}
        right={<Settings2 size={20} color="var(--text-secondary)" style={{ cursor:'pointer' }} />} />
      <div className="map-container" style={{ height:180, position:'relative', flexShrink:0, overflow:'hidden' }}>
        <MapSVG mini />
        {[{ top:'35%', left:'45%', c:'#E53935' },{ top:'55%', left:'30%', c:'#757575' },{ top:'42%', left:'65%', c:'#388E3C' }]
          .map((pin, i) => (
            <div key={i} style={{ position:'absolute', top:pin.top, left:pin.left, transform:'translate(-50%,-100%)', zIndex:5 }}>
              <MapPin size={26} color={pin.c} fill={pin.c} strokeWidth={1.5} />
            </div>
          ))}
      </div>
      <div className="screen-scroll" style={{ background:'#fff' }}>
        {allPlaces.map(p => (
          <div key={p.id} className="place-item" onClick={() => go('place', p)}>
            <PlaceImg id={p.img} className="place-thumb" />
            <div className="place-info">
              <div className="place-name">{p.name}</div>
              <div className="place-loc">{p.loc}</div>
              <div className="place-dist">{p.dist}</div>
            </div>
            <button className={`heart-btn${favs.has(p.id) ? ' active':''}`}
              onClick={e => { e.stopPropagation(); toggleFav(p.id) }}>
              <Heart size={18} fill={favs.has(p.id) ? '#E53935':'none'} />
            </button>
          </div>
        ))}
        <div style={{ padding:'16px 20px' }}>
          <button className="btn-primary" onClick={() => go('map')}>View All on Map</button>
        </div>
      </div>
    </div>
  )
}

// ─── 4. PLACE DETAILS ────────────────────────────────────────────────────────
function PlaceScreen({ go, place, favs, toggleFav, from }: {
  go: (s: Screen, p?: any) => void
  place: any
  favs: Set<number>
  toggleFav: (id: number) => void
  from: Screen
}) {
  const [tab, setTab] = useState('Overview')
  const p = place || allPlaces[0]

  return (
    <div className="screen">
      <div style={{ position:'relative', height:200, flexShrink:0 }}>
        <PlaceImg id={p.img} style={{ width:'100%', height:200, borderRadius:0 }} />
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to bottom,rgba(0,0,0,0.4) 0%,transparent 55%)' }}/>
        <div style={{ position:'absolute', top:42, left:16, right:16, display:'flex', justifyContent:'space-between', alignItems:'center' }}>
          <button style={{ background:'rgba(255,255,255,0.92)', border:'none', borderRadius:10, width:36, height:36, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}
            onClick={() => go(from)}>
            <ChevronLeft size={18} color="var(--text)" />
          </button>
          <span style={{ color:'white', fontWeight:700, fontSize:15, textShadow:'0 1px 4px rgba(0,0,0,0.6)', maxWidth:200, textAlign:'center' }}>{p.name}</span>
          <button style={{ background:'rgba(255,255,255,0.92)', border:'none', borderRadius:10, width:36, height:36, display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer' }}
            onClick={() => toggleFav(p.id)}>
            <Heart size={16} color="#E53935" fill={favs.has(p.id) ? '#E53935':'none'} />
          </button>
        </div>
      </div>

      {/* Info badges */}
      <div style={{ background:'#fff' }}>
        <div className="info-badges" style={{ paddingTop:14 }}>
          {[
            { icon: MapPin, label:'Distance', val: p.dist },
            { icon: Clock,  label:'Open Now',  val: p.time },
            { icon: Star,   label:'Best Time', val: p.season },
          ].map(({ icon: Icon, label, val }) => (
            <div key={label} className="info-badge">
              <Icon size={12} color="var(--primary)" />
              <div>
                <span className="info-badge-label">{label}</span>
                <span style={{ fontSize:11 }}>{val}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="tabs">
          {['Overview','Gallery','Audio Guide','Info'].map(t => (
            <button key={t} className={`tab${tab===t?' active':''}`} onClick={() => setTab(t)}>{t}</button>
          ))}
        </div>
      </div>

      <div className="screen-scroll" style={{ background:'#fff' }}>
        {tab === 'Overview' && (
          <>
            <div style={{ padding:'16px 20px 8px' }}>
              <p style={{ fontSize:14, color:'var(--text)', lineHeight:1.75 }}>
                {p.name} is one of Karnataka's most celebrated heritage destinations. This site bears witness to the grandeur of a glorious past — from magnificent temples to ancient rock-cut architecture. Visitors can explore monumental structures, intricate carvings, and rich cultural history.
              </p>
            </div>
            <div style={{ padding:'4px 20px 8px' }}>
              <div style={{ fontSize:15, fontWeight:700, marginBottom:10 }}>Facilities</div>
              <div className="facilities-row">
                {[
                  { icon: ParkingCircle, label:'Parking'    },
                  { icon: UserCheck,     label:'Restroom'   },
                  { icon: Utensils,      label:'Food'       },
                  { icon: Mic,           label:'Guide'      },
                  { icon: Accessibility, label:'Wheelchair' },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="facility">
                    <div style={{ width:40, height:40, background:'#FFF5EB', borderRadius:10, display:'flex', alignItems:'center', justifyContent:'center' }}>
                      <Icon size={18} color="var(--primary)" />
                    </div>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ padding:'12px 20px 20px' }}>
              <button className="btn-primary" onClick={() => go('map')}>
                <span style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
                  <Navigation size={16} /> Get Directions
                </span>
              </button>
            </div>
          </>
        )}
        {tab === 'Gallery' && (
          <div style={{ padding:'12px 20px' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8 }}>
              {['hampi','badami','aihole','gokarna','belur','hampi'].map((id,i) => (
                <PlaceImg key={i} id={id} style={{ width:'100%', height:110, borderRadius:10 }} />
              ))}
            </div>
          </div>
        )}
        {tab === 'Audio Guide' && (
          <div style={{ padding:'16px 20px' }}>
            <div style={{ background:'#FFF5EB', borderRadius:14, padding:'20px', textAlign:'center' }}>
              <div style={{ fontSize:15, fontWeight:700, color:'var(--text)', marginBottom:4 }}>{p.name}</div>
              <div style={{ fontSize:12, color:'var(--text-secondary)', marginBottom:16 }}>Introduction • 5:20</div>
              <div className="audio-progress"><div className="audio-progress-fill"/><div className="audio-thumb"/></div>
              <div style={{ display:'flex', justifyContent:'space-between', fontSize:11, color:'var(--text-secondary)', margin:'6px 0 16px' }}>
                <span>1:15</span><span>5:20</span>
              </div>
              <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:20 }}>
                <button className="skip-btn"><SkipBack size={16}/></button>
                <button className="play-btn" onClick={() => go('audio')}><Play size={24} fill="white"/></button>
                <button className="skip-btn"><SkipForward size={16}/></button>
              </div>
              <div style={{ marginTop:16, fontSize:13, color:'var(--primary)', cursor:'pointer', fontWeight:600 }}
                onClick={() => go('audio')}>Open Full Audio Guide →</div>
            </div>
          </div>
        )}
        {tab === 'Info' && (
          <div style={{ padding:'16px 20px' }}>
            {[
              ['Entry Fee',    p.fee],
              ['Best Season',  p.season],
              ['Timings',      p.time],
              ['Category',     p.cat],
              ['Location',     p.loc],
              ['Contact',      '+91 9876-543210'],
            ].map(([k,v]) => (
              <div key={k} style={{ padding:'12px 0', borderBottom:'1px solid var(--border)', display:'flex', justifyContent:'space-between' }}>
                <span style={{ fontSize:13, color:'var(--text-secondary)' }}>{k}</span>
                <span style={{ fontSize:13, fontWeight:500, color:'var(--text)', textAlign:'right', maxWidth:'55%' }}>{v}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ─── 5. QR SCANNER ───────────────────────────────────────────────────────────
function QRScreen({ go }: { go: (s: Screen, p?: any) => void }) {
  const [scanned, setScanned] = useState(false)
  const [error, setError] = useState('')
  const scannerRef = useRef<any>(null)
  const startedRef = useRef(false)

  useEffect(() => {
    if (startedRef.current) return
    startedRef.current = true

    import('html5-qrcode').then(({ Html5QrcodeScanner }) => {
      const scanner = new Html5QrcodeScanner(
        'qr-reader',
        { fps: 10, qrbox: { width: 250, height: 250 }, rememberLastUsedCamera: true },
        false
      )
      scanner.render(
        (_text: string) => {
          scanner.clear().catch(() => {})
          setScanned(true)
        },
        (_err: string) => { setError(_err) }
      )
      scannerRef.current = scanner
    }).catch(() => setError('Scanner failed to load'))

    return () => { scannerRef.current?.clear().catch(() => {}) }
  }, [])

  if (scanned) {
    return (
      <div className="screen">
        <AppHeader title="QR Result" onBack={() => { setScanned(false); startedRef.current = false }} />
        <div style={{ padding:'30px 20px', textAlign:'center' }}>
          <div style={{ width:60, height:60, background:'#E8F5E9', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 16px' }}>
            <svg viewBox="0 0 24 24" width={30} height={30} fill="none" stroke="#2E7D32" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"/>
            </svg>
          </div>
          <div style={{ fontSize:18, fontWeight:700, color:'var(--text)' }}>QR Code Scanned!</div>
          <div style={{ fontSize:13, color:'var(--text-secondary)', marginTop:6, marginBottom:24 }}>Hampi Heritage Site detected</div>
          <PlaceImg id="hampi" style={{ width:'100%', height:160, borderRadius:14 }} />
          <div style={{ marginTop:16, fontSize:16, fontWeight:700 }}>Hampi Heritage Site</div>
          <div style={{ fontSize:13, color:'var(--text-secondary)', marginTop:4 }}>Koppal, Karnataka · 2.1 km</div>
          <div style={{ marginTop:30, display:'flex', flexDirection:'column', gap:12 }}>
            <button className="btn-primary" onClick={() => go('place', allPlaces[0])}>View Place Details</button>
            <button className="btn-outline" onClick={() => go('audio')}>Open Audio Guide</button>
            <button className="btn-outline" onClick={() => go('checkin')}>Check In Here</button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="screen" style={{ background:'#0D0D0D', display:'flex', flexDirection:'column' }}>
      <StatusBar dark />
      <div style={{ display:'flex', alignItems:'center', padding:'52px 20px 12px', zIndex:5, position:'relative' }}>
        <button style={{ background:'none', border:'none', cursor:'pointer', color:'white' }} onClick={() => go('home')}>
          <ChevronLeft size={24}/>
        </button>
        <span style={{ color:'white', fontWeight:700, fontSize:17, flex:1, textAlign:'center' }}>Scan QR Code</span>
        <div style={{ width:24 }}/>
      </div>
      <div id="qr-reader" style={{ flex:1, width:'100%' }} />
      {error && <p style={{ color:'#ff6b6b', textAlign:'center', padding:12, fontSize:12 }}>Camera error — allow camera permission</p>}
    </div>
  )
}

// ─── 6. AUDIO GUIDE ──────────────────────────────────────────────────────────
const guideTexts = [
  "Welcome to Hampi Heritage Site, a UNESCO World Heritage Site in Koppal, Karnataka. Once the royal capital of the Vijayanagara Empire in the 14th to 16th centuries, Hampi rugged landscape is scattered with over 1600 ancient monuments, temples, and ruins.",
  "The Virupaksha Temple is one of India oldest continuously functioning temples, dedicated to Lord Shiva. Its towering 50 metre gopuram has stood for over 1300 years and remains an active place of worship even today.",
  "The Vittala Temple is Hampi most breathtaking architectural masterpiece. Its famous stone chariot, a symbol of Karnataka, and musical pillars that produce distinct tones when struck are 15th century engineering marvels.",
  "The Royal Enclosure was the ceremonial heart of the Vijayanagara Empire, spanning nearly 60000 square metres. It houses the Mahanavami Dibba platform used for royal festivals and elephant processions during Dasara celebrations.",
  "The Elephant Stables are a grand row of eleven domed chambers built in the Indo-Islamic style. These stables once housed the royal war elephants and stand as a symbol of the empire multicultural architecture.",
]

function AudioScreen({ go }: { go: (s: Screen) => void }) {
  const [playing, setPlaying] = useState(false)
  const [activeTrack, setActiveTrack] = useState(0)
  const [progress, setProgress] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const durToSec = (dur: string) => { const [m, s] = dur.split(':').map(Number); return m * 60 + s }

  const stopAll = async () => {
    try { await TextToSpeech.stop() } catch (_) {}
    if (intervalRef.current) clearInterval(intervalRef.current)
    setPlaying(false)
    setProgress(0)
  }

  const startTrack = async (idx: number) => {
    await stopAll()
    setActiveTrack(idx)
    setPlaying(true)
    setProgress(0)
    const total = durToSec(playlist[idx].dur)
    intervalRef.current = setInterval(() => {
      setProgress(p => { if (p >= 100) { clearInterval(intervalRef.current!); setPlaying(false); return 0 } return p + (100 / total) })
    }, 1000)
    try {
      await TextToSpeech.speak({ text: guideTexts[idx], lang: 'en-US', rate: 0.9, pitch: 1.0, volume: 1.0, category: 'ambient' })
      setPlaying(false); setProgress(0)
      if (intervalRef.current) clearInterval(intervalRef.current)
    } catch (_) {}
  }

  const togglePlay = () => {
    if (playing) { stopAll() } else { startTrack(activeTrack) }
  }

  useEffect(() => () => { TextToSpeech.stop().catch(() => {}); if (intervalRef.current) clearInterval(intervalRef.current) }, [])

  return (
    <div className="screen">
      <AppHeader title="Audio Guide" onBack={() => { stopAll(); go('home') }}
        right={<List size={20} color="var(--text-secondary)" style={{ cursor:'pointer' }}/>}/>
      <div className="screen-scroll">
        <div style={{ margin:'8px 20px', borderRadius:16, overflow:'hidden', height:170 }}>
          <PlaceImg id="hampi" style={{ width:'100%', height:170, borderRadius:0 }}/>
        </div>
        <div style={{ padding:'14px 20px 4px' }}>
          <div style={{ fontSize:17, fontWeight:800, color:'var(--text)' }}>Hampi Heritage Site</div>
          <div style={{ fontSize:13, color:'var(--text-secondary)', marginTop:3, marginBottom:18 }}>{playlist[activeTrack].name}</div>
          <div className="audio-progress" style={{ marginBottom:6 }}>
            <div className="audio-progress-fill" style={{ width:`${progress}%`, transition:'width 1s linear' }}/>
            <div className="audio-thumb" style={{ left:`calc(${progress}% - 7px)` }}/>
          </div>
          <div style={{ display:'flex', justifyContent:'space-between', fontSize:12, color:'var(--text-secondary)', marginBottom:22 }}>
            <span>{Math.floor(progress / 100 * durToSec(playlist[activeTrack].dur) / 60)}:{String(Math.floor(progress / 100 * durToSec(playlist[activeTrack].dur) % 60)).padStart(2,'0')}</span>
            <span>{playlist[activeTrack].dur}</span>
          </div>
          <div style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:24 }}>
            <button className="skip-btn" onClick={() => startTrack(Math.max(0, activeTrack - 1))}>
              <RotateCcw size={14}/><span style={{ fontSize:9 }}>10</span>
            </button>
            <button className="play-btn" onClick={togglePlay}>
              {playing
                ? <div style={{ display:'flex', gap:3 }}>
                    <div style={{ width:4, height:20, background:'white', borderRadius:2 }}/>
                    <div style={{ width:4, height:20, background:'white', borderRadius:2 }}/>
                  </div>
                : <Play size={26} fill="white"/>}
            </button>
            <button className="skip-btn" onClick={() => startTrack(Math.min(playlist.length - 1, activeTrack + 1))}>
              <SkipForward size={14}/><span style={{ fontSize:9 }}>10</span>
            </button>
          </div>
        </div>

        <div className="next-track" style={{ cursor:'pointer' }}
          onClick={() => startTrack(Math.min(playlist.length - 1, activeTrack + 1))}>
          <span>Next: {playlist[Math.min(activeTrack + 1, playlist.length - 1)].name}</span>
          <ChevronRight size={16}/>
        </div>

        <div style={{ paddingTop:4 }}>
          {playlist.map((item, i) => (
            <div key={i} onClick={() => startTrack(i)}
              style={{ display:'flex', alignItems:'center', padding:'11px 20px', borderBottom:'1px solid var(--border)', background: i===activeTrack ? '#FFF5EB':'white', cursor:'pointer' }}>
              <div style={{ width:34, height:34, background: i===activeTrack ? 'var(--primary)':'#F0EDE8', borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center', marginRight:12, flexShrink:0 }}>
                {i===activeTrack
                  ? (playing ? <Pause size={14} fill="white" color="white"/> : <Play size={14} fill="white" color="white"/>)
                  : <span style={{ fontSize:12, fontWeight:600, color:'var(--text-secondary)' }}>{i+1}</span>}
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight: i===activeTrack ? 700:500, color: i===activeTrack ? 'var(--primary)':'var(--text)' }}>{item.name}</div>
                <div style={{ fontSize:12, color:'var(--text-secondary)' }}>{item.dur}</div>
              </div>
              <Headphones size={16} color={i===activeTrack ? 'var(--primary)':'#ccc'} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── 7. LANGUAGE ─────────────────────────────────────────────────────────────
function LanguageScreen({ go, selected, setSelected }: {
  go: (s: Screen) => void
  selected: string
  setSelected: (l: string) => void
}) {
  const [local, setLocal] = useState(selected)
  return (
    <div className="screen">
      <AppHeader title="Select Language" onBack={() => go('profile')} />
      <div className="screen-scroll" style={{ background:'#fff' }}>
        <div style={{ height:12 }}/>
        {langs.map(lang => (
          <div key={lang} className="lang-item" onClick={() => setLocal(lang)}>
            <span>{lang}</span>
            <div className={`radio${local===lang?' selected':''}`}/>
          </div>
        ))}
        <div style={{ padding:'24px 20px' }}>
          <button className="btn-primary" onClick={() => { setSelected(local); go('profile') }}>Save</button>
        </div>
      </div>
    </div>
  )
}

// ─── 8. MAP VIEW ─────────────────────────────────────────────────────────────
function MapViewScreen({ go }: { go: (s: Screen, p?: any) => void }) {
  const [active, setActive] = useState(0)
  const pins = [
    { top:'30%', left:'50%', color:'#E53935', size:32, place: allPlaces[0] },
    { top:'52%', left:'28%', color:'#1976D2', size:26, place: allPlaces[1] },
    { top:'45%', left:'68%', color:'#388E3C', size:26, place: allPlaces[2] },
    { top:'65%', left:'42%', color:'#F57C00', size:26, place: allPlaces[3] },
  ]
  return (
    <div className="screen">
      <AppHeader title="Map View" onBack={() => go('home')}
        right={<Navigation size={20} color="var(--primary)" style={{ cursor:'pointer' }}/>}/>
      <div className="map-full-screen" style={{ flex:1, position:'relative', overflow:'hidden' }}>
        <MapSVG/>
        {pins.map((pin, i) => (
          <div key={i} style={{ position:'absolute', top:pin.top, left:pin.left, transform:'translate(-50%,-100%)', zIndex:5, cursor:'pointer' }}
            onClick={() => setActive(i)}>
            <MapPin size={pin.size} color={pin.color} fill={pin.color} strokeWidth={1.5}
              style={{ filter: i===active ? 'drop-shadow(0 4px 6px rgba(0,0,0,0.4))':'none', transform: i===active ? 'scale(1.2)':'none', transition:'transform 0.2s' }}/>
          </div>
        ))}
        <div className="map-popup">
          <PlaceImg id={pins[active].place.img} className="map-popup-img"/>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:13, fontWeight:600, color:'var(--text)' }}>{pins[active].place.name}</div>
            <div style={{ fontSize:11, color:'var(--text-secondary)', marginTop:2 }}>{pins[active].place.dist} away</div>
          </div>
          <button className="view-details-btn" onClick={() => go('place', pins[active].place)}>View Details</button>
        </div>
      </div>
      <BottomNav current="map" go={go}/>
    </div>
  )
}

// ─── 9. CHECK-IN ─────────────────────────────────────────────────────────────
function CheckinScreen({ go, addCheckin }: { go: (s: Screen) => void; addCheckin: (p: any) => void }) {
  const [step, setStep] = useState<'select'|'confirm'|'done'>('select')
  const [chosen, setChosen] = useState(allPlaces[0])

  if (step === 'done') return (
    <div className="screen">
      <AppHeader title="Check-In" onBack={() => go('home')}/>
      <div className="checkin-wrapper">
        <div style={{ position:'relative', display:'flex', flexDirection:'column', alignItems:'center' }}>
          <PlaceImg id={chosen.img} style={{ width:180, height:150, borderRadius:20, opacity:0.65 }}/>
          <div style={{ position:'absolute', bottom:-22, width:50, height:50, background:'#2E7D32', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center', border:'3px solid white' }}>
            <svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="white" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
        </div>
        <div style={{ textAlign:'center', marginTop:44 }}>
          <div style={{ fontSize:20, fontWeight:800, color:'var(--text)' }}>Checked-In Successfully!</div>
          <div style={{ fontSize:15, fontWeight:600, color:'var(--primary)', marginTop:8 }}>{chosen.name}</div>
          <div style={{ fontSize:13, color:'var(--text-secondary)', marginTop:4 }}>{new Date().toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' })}, {new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' })}</div>
        </div>
        <div style={{ marginTop:40, width:'100%', display:'flex', flexDirection:'column', gap:10 }}>
          <button className="btn-primary" onClick={() => go('checkins')}>View My Check-Ins</button>
          <button className="btn-outline" onClick={() => { setChosen(allPlaces[0]); setStep('select'); }}>Check-In Another</button>
        </div>
      </div>
    </div>
  )

  if (step === 'confirm') return (
    <div className="screen">
      <AppHeader title="Confirm Check-In" onBack={() => setStep('select')}/>
      <div className="screen-scroll">
        <div style={{ padding:'20px', textAlign:'center' }}>
          <PlaceImg id={chosen.img} style={{ width:'100%', height:180, borderRadius:16 }}/>
          <div style={{ marginTop:18, fontSize:17, fontWeight:700 }}>{chosen.name}</div>
          <div style={{ fontSize:13, color:'var(--text-secondary)', marginTop:4 }}>{chosen.loc}</div>
          <div style={{ marginTop:6, fontSize:13, color:'var(--text-secondary)' }}>{chosen.dist} away</div>
          <div style={{ marginTop:30, display:'flex', flexDirection:'column', gap:12 }}>
            <button className="btn-primary" onClick={() => { addCheckin(chosen); setStep('done') }}>Check In Now</button>
            <button className="btn-outline" onClick={() => setStep('select')}>Choose Different Place</button>
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="screen">
      <AppHeader title="Check-In" onBack={() => go('home')}/>
      <div className="screen-scroll" style={{ background:'#fff' }}>
        <div style={{ padding:'12px 20px 6px', fontSize:13, color:'var(--text-secondary)', fontWeight:600 }}>SELECT A PLACE</div>
        {allPlaces.map(p => (
          <div key={p.id} className="place-item" style={{ background: chosen.id===p.id ? '#FFF5EB':'#fff', cursor:'pointer' }}
            onClick={() => setChosen(p)}>
            <PlaceImg id={p.img} className="place-thumb"/>
            <div className="place-info">
              <div className="place-name">{p.name}</div>
              <div className="place-loc">{p.loc}</div>
              <div className="place-dist">{p.dist}</div>
            </div>
            <div style={{ width:22, height:22, borderRadius:'50%', border:`2px solid ${chosen.id===p.id ? 'var(--primary)':'#ccc'}`, display:'flex', alignItems:'center', justifyContent:'center' }}>
              {chosen.id===p.id && <div style={{ width:11, height:11, background:'var(--primary)', borderRadius:'50%' }}/>}
            </div>
          </div>
        ))}
        <div style={{ padding:'16px 20px' }}>
          <button className="btn-primary" onClick={() => setStep('confirm')}>Continue</button>
        </div>
      </div>
    </div>
  )
}

// ─── 10. MY CHECK-INS ────────────────────────────────────────────────────────
function CheckinsScreen({ go, checkins }: { go: (s: Screen) => void; checkins: any[] }) {
  return (
    <div className="screen">
      <AppHeader title="My Check-Ins" onBack={() => go('profile')}/>
      <div className="screen-scroll" style={{ background:'#fff' }}>
        {checkins.length === 0 ? (
          <div style={{ textAlign:'center', padding:'60px 20px', color:'var(--text-secondary)' }}>
            <CheckSquare size={48} color="#ddd" style={{ marginBottom:12 }}/>
            <div style={{ fontSize:15, fontWeight:600 }}>No check-ins yet</div>
            <div style={{ fontSize:13, marginTop:6 }}>Visit a heritage site and check in</div>
            <button className="btn-primary" style={{ marginTop:24 }} onClick={() => go('checkin')}>Check In Now</button>
          </div>
        ) : (
          checkins.map((c, i) => (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:12, padding:'12px 20px', borderBottom:'1px solid var(--border)' }}>
              <PlaceImg id={c.place.img} className="place-thumb"/>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:14, fontWeight:600, color:'var(--text)' }}>{c.place.name}</div>
                <div style={{ fontSize:12, color:'var(--text-secondary)', marginTop:2 }}>{c.place.loc}</div>
                <div style={{ fontSize:11, color:'var(--primary)', marginTop:2 }}>{c.time}</div>
              </div>
              <div style={{ width:32, height:32, background:'#E8F5E9', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center' }}>
                <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="#2E7D32" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

// ─── 11. FAVOURITES ──────────────────────────────────────────────────────────
function FavouritesScreen({ go, favs, toggleFav }: {
  go: (s: Screen, p?: any) => void
  favs: Set<number>
  toggleFav: (id: number) => void
}) {
  const favPlaces = allPlaces.filter(p => favs.has(p.id))
  return (
    <div className="screen">
      <div className="app-header">
        <div style={{ width:22 }}/>
        <span className="page-title">Favourites</span>
        <div style={{ width:22 }}/>
      </div>
      <div className="screen-scroll" style={{ background:'#fff' }}>
        {favPlaces.length === 0 ? (
          <div style={{ textAlign:'center', padding:'60px 20px', color:'var(--text-secondary)' }}>
            <Heart size={48} color="#ddd" style={{ marginBottom:12 }}/>
            <div style={{ fontSize:16, fontWeight:600 }}>No favourites yet</div>
            <div style={{ fontSize:13, marginTop:6 }}>Tap the heart icon on any place to save it</div>
            <button className="btn-primary" style={{ marginTop:24 }} onClick={() => go('nearby')}>Explore Places</button>
          </div>
        ) : (
          favPlaces.map(p => (
            <div key={p.id} className="place-item" onClick={() => go('place', p)}>
              <PlaceImg id={p.img} className="place-thumb"/>
              <div className="place-info">
                <div className="place-name">{p.name}</div>
                <div className="place-loc">{p.loc}</div>
                <div className="place-dist">{p.dist}</div>
              </div>
              <button className="heart-btn active" onClick={e => { e.stopPropagation(); toggleFav(p.id) }}>
                <Heart size={18} fill="#E53935"/>
              </button>
            </div>
          ))
        )}
      </div>
      <BottomNav current="favourites" go={go}/>
    </div>
  )
}

// ─── 12. PROFILE ─────────────────────────────────────────────────────────────
function ProfileScreen({ go, lang, checkins, favs }: {
  go: (s: Screen) => void
  lang: string
  checkins: any[]
  favs: Set<number>
}) {
  return (
    <div className="screen">
      <div className="app-header">
        <div style={{ width:22 }}/>
        <span className="page-title">Profile</span>
        <div style={{ width:22 }}/>
      </div>
      <div className="screen-scroll">
        <div style={{ background:'#fff', padding:'20px 20px 24px', display:'flex', flexDirection:'column', alignItems:'center', gap:10 }}>
          <div style={{ width:72, height:72, background:'#EDE8E2', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center' }}>
            <User size={38} color="#aaa"/>
          </div>
          <div style={{ fontSize:17, fontWeight:700, color:'var(--text)' }}>Heritage Explorer</div>
          <div style={{ fontSize:13, color:'var(--text-secondary)' }}>explorer@example.com</div>
          <button style={{ background:'none', border:'1.5px solid var(--primary)', color:'var(--primary)', borderRadius:10, padding:'7px 24px', fontSize:13, fontWeight:600, cursor:'pointer' }}>
            Edit Profile
          </button>
        </div>

        {/* Stats */}
        <div style={{ display:'flex', background:'#fff', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)', margin:'8px 0' }}>
          {[['Check-Ins', checkins.length],['Favourites', favs.size],['Explored', '3 Cities']].map(([label,val]) => (
            <div key={String(label)} style={{ flex:1, padding:'14px 8px', textAlign:'center', borderRight:'1px solid var(--border)' }}>
              <div style={{ fontSize:18, fontWeight:800, color:'var(--primary)' }}>{val}</div>
              <div style={{ fontSize:11, color:'var(--text-secondary)', marginTop:2 }}>{label}</div>
            </div>
          ))}
        </div>

        <div className="divider"/>

        <div style={{ background:'#fff' }}>
          {[
            { icon: CheckSquare, label:'My Check-Ins',   action:'checkins' as Screen },
            { icon: Heart,       label:'Favourites',     action:'favourites' as Screen },
            { icon: Download,    label:'Downloads',      action:'settings' as Screen },
            { icon: Globe,       label:'App Language',   action:'language' as Screen, value: lang },
            { icon: Settings2,   label:'Settings',       action:'settings' as Screen },
            { icon: HelpCircle,  label:'Help & Support', action:'help' as Screen },
            { icon: Info,        label:'About Us',       action:'about' as Screen },
          ].map(({ icon: Icon, label, action, value }) => (
            <div key={label} className="profile-menu-item" onClick={() => go(action)}>
              <div className="profile-menu-left">
                <div style={{ width:34, height:34, background:'#FFF5EB', borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Icon size={17} color="var(--primary)"/>
                </div>
                {label}
              </div>
              <div style={{ display:'flex', alignItems:'center', gap:4 }}>
                {value && <span className="profile-menu-value">{value}</span>}
                <ChevronRight size={16} color="#ccc"/>
              </div>
            </div>
          ))}
        </div>

        <div className="divider"/>
        <div style={{ padding:'16px 20px 30px', background:'#fff' }}>
          <button className="btn-primary">
            <span style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8 }}>
              <LogOut size={16}/> Logout
            </span>
          </button>
        </div>
      </div>
      <BottomNav current="profile" go={go}/>
    </div>
  )
}

// ─── 13. CATEGORIES ──────────────────────────────────────────────────────────
function CategoriesScreen({ go, favs, toggleFav }: {
  go: (s: Screen, p?: any) => void
  favs: Set<number>
  toggleFav: (id: number) => void
}) {
  const [activeCat, setActiveCat] = useState<string|null>(null)
  const cats = [
    { label:'Temples',        color:'#8B4513', bg:'#FFF0E6', emoji:'🛕' },
    { label:'Fort & Palaces', color:'#5D4037', bg:'#EFEBE9', emoji:'🏯' },
    { label:'Caves',          color:'#455A64', bg:'#ECEFF1', emoji:'🪨' },
    { label:'Museums',        color:'#1565C0', bg:'#E3F2FD', emoji:'🏛️' },
    { label:'Nature & Farmlands', color:'#2E7D32', bg:'#E8F5E9', emoji:'🌿' },
    { label:'Other Sites',    color:'#6A1B9A', bg:'#F3E5F5', emoji:'🗺️' },
  ]
  const filtered = activeCat ? allPlaces.filter(p => p.cat === activeCat) : []

  return (
    <div className="screen">
      <AppHeader title="Categories" onBack={() => go('home')}/>
      <div className="screen-scroll">
        <div className="cat-grid">
          {cats.map(({ label, color, bg, emoji }) => (
            <button key={label} className="cat-item"
              onClick={() => setActiveCat(activeCat===label ? null : label)}
              style={{ border: activeCat===label ? `2px solid ${color}`:'1px solid var(--border)', cursor:'pointer', background: activeCat===label ? bg:'#fff' }}>
              <div style={{ width:56, height:56, background: activeCat===label ? bg:'#F8F5F1', borderRadius:14, display:'flex', alignItems:'center', justifyContent:'center', fontSize:28 }}>
                {emoji}
              </div>
              <span className="cat-label" style={{ color }}>{label}</span>
            </button>
          ))}
        </div>

        {activeCat && filtered.length > 0 && (
          <>
            <div className="section-header">
              <span className="section-title">{activeCat}</span>
              <span style={{ fontSize:12, color:'var(--text-secondary)' }}>{filtered.length} places</span>
            </div>
            {filtered.map(p => (
              <div key={p.id} className="place-item" onClick={() => go('place', p)}>
                <PlaceImg id={p.img} className="place-thumb"/>
                <div className="place-info">
                  <div className="place-name">{p.name}</div>
                  <div className="place-loc">{p.loc}</div>
                  <div className="place-dist">{p.dist}</div>
                </div>
                <button className={`heart-btn${favs.has(p.id)?' active':''}`}
                  onClick={e => { e.stopPropagation(); toggleFav(p.id) }}>
                  <Heart size={18} fill={favs.has(p.id) ? '#E53935':'none'}/>
                </button>
              </div>
            ))}
          </>
        )}

        {activeCat && filtered.length === 0 && (
          <div style={{ padding:'40px 20px', textAlign:'center', color:'var(--text-secondary)' }}>
            No places in this category yet
          </div>
        )}

        {!activeCat && (
          <>
            <div className="section-header">
              <span className="section-title">All Places</span>
            </div>
            {allPlaces.map(p => (
              <div key={p.id} className="place-item" onClick={() => go('place', p)}>
                <PlaceImg id={p.img} className="place-thumb"/>
                <div className="place-info">
                  <div className="place-name">{p.name}</div>
                  <div className="place-loc">{p.loc}</div>
                  <div className="place-dist">{p.dist} · {p.cat}</div>
                </div>
                <button className={`heart-btn${favs.has(p.id)?' active':''}`}
                  onClick={e => { e.stopPropagation(); toggleFav(p.id) }}>
                  <Heart size={18} fill={favs.has(p.id) ? '#E53935':'none'}/>
                </button>
              </div>
            ))}
          </>
        )}
        <div style={{ height:20 }}/>
      </div>
    </div>
  )
}

// ─── 14. EVENTS ──────────────────────────────────────────────────────────────
function EventsScreen({ go }: { go: (s: Screen) => void }) {
  const [registered, setRegistered] = useState<Set<string>>(new Set())

  const handleRegister = (name: string) => {
    setRegistered(prev => {
      const next = new Set(prev)
      next.add(name)
      return next
    })
  }

  return (
    <div className="screen">
      <AppHeader title="Upcoming Events" onBack={() => go('home')}/>
      <div className="screen-scroll" style={{ background:'#fff' }}>
        {events.map((ev, i) => {
          const isRegistered = registered.has(ev.name)
          const imgUrl = eventImgUrls[ev.name] || placeImgUrls[ev.img] || placeImgUrls['hampi']
          return (
            <div key={i} style={{ margin:'0 16px 12px', borderRadius:14, overflow:'hidden', border:'1px solid var(--border)' }}>
              <img src={imgUrl} style={{ width:'100%', height:140, objectFit:'cover', display:'block' }} alt={ev.name} loading="lazy" />
              <div style={{ padding:'12px 14px' }}>
                <div style={{ fontSize:15, fontWeight:700, color:'var(--text)' }}>{ev.name}</div>
                <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:6 }}>
                  <Calendar size={13} color="var(--primary)"/>
                  <span style={{ fontSize:12, color:'var(--text-secondary)' }}>{ev.date}</span>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:6, marginTop:4 }}>
                  <MapPin size={13} color="var(--text-secondary)"/>
                  <span style={{ fontSize:12, color:'var(--text-secondary)' }}>{ev.loc}</span>
                </div>
                <button
                  onClick={() => handleRegister(ev.name)}
                  style={{
                    marginTop:10,
                    background: isRegistered ? '#E8F5E9' : 'var(--primary)',
                    color: isRegistered ? '#2E7D32' : 'white',
                    border: isRegistered ? '1px solid #2E7D32' : 'none',
                    borderRadius:8, padding:'8px 16px', fontSize:12, fontWeight:600, cursor:'pointer',
                    display:'flex', alignItems:'center', gap:6
                  }}>
                  {isRegistered ? (
                    <>
                      <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="#2E7D32" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      Registered!
                    </>
                  ) : 'Register Interest'}
                </button>
              </div>
            </div>
          )
        })}
        <div style={{ height:16 }}/>
      </div>
    </div>
  )
}

// ─── 15. SETTINGS ────────────────────────────────────────────────────────────
function SettingsScreen({ go }: { go: (s: Screen) => void }) {
  const [notifs, setNotifs] = useState(true)
  const [offline, setOffline] = useState(false)
  const [hq, setHq] = useState(true)

  const Toggle = ({ val, set }: { val: boolean; set: (v: boolean) => void }) => (
    <div onClick={() => set(!val)}
      style={{ width:46, height:26, background: val ? 'var(--primary)':'#ccc', borderRadius:13, position:'relative', cursor:'pointer', transition:'background 0.2s' }}>
      <div style={{ position:'absolute', top:3, left: val ? 23:3, width:20, height:20, background:'white', borderRadius:'50%', transition:'left 0.2s' }}/>
    </div>
  )

  return (
    <div className="screen">
      <AppHeader title="Settings" onBack={() => go('profile')}/>
      <div className="screen-scroll" style={{ background:'var(--bg)' }}>
        <div style={{ margin:'12px 0 0', background:'#fff', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
          {[
            { label:'Notifications', sub:'Event alerts & updates', val:notifs, set:setNotifs },
            { label:'Offline Maps', sub:'Download maps for offline use', val:offline, set:setOffline },
            { label:'HD Audio', sub:'Higher quality audio guides', val:hq, set:setHq },
          ].map(({ label, sub, val, set }) => (
            <div key={label} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 20px', borderBottom:'1px solid var(--border)' }}>
              <div>
                <div style={{ fontSize:14, fontWeight:500, color:'var(--text)' }}>{label}</div>
                <div style={{ fontSize:12, color:'var(--text-secondary)', marginTop:2 }}>{sub}</div>
              </div>
              <Toggle val={val} set={set}/>
            </div>
          ))}
        </div>
        <div style={{ margin:'12px 0 0', background:'#fff', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
          {[
            { label:'App Language', action: () => go('language') },
            { label:'Clear Cache', action: () => {} },
            { label:'Privacy Policy', action: () => {} },
            { label:'Terms of Service', action: () => {} },
          ].map(({ label, action }) => (
            <div key={label} className="profile-menu-item" onClick={action}>
              <span style={{ fontSize:14, color:'var(--text)' }}>{label}</span>
              <ChevronRight size={16} color="#ccc"/>
            </div>
          ))}
        </div>
        <div style={{ padding:'20px', textAlign:'center', fontSize:12, color:'var(--text-secondary)' }}>
          Virasat – Namma Guide v1.0.0
        </div>
      </div>
    </div>
  )
}

// ─── 16. HELP ────────────────────────────────────────────────────────────────
function HelpScreen({ go }: { go: (s: Screen) => void }) {
  const [open, setOpen] = useState<number|null>(null)
  const faqs = [
    { q:'How do I check in at a heritage site?', a:'Tap "Check-In" from the home screen, choose the site you are visiting, and tap "Check In Now". Your visit will be recorded.' },
    { q:'How does the QR scanner work?', a:'Point your camera at a QR code displayed at heritage sites. The app will instantly show you information about that location.' },
    { q:'Can I use the app offline?', a:'Audio guides and previously viewed content are cached for offline use. Enable "Offline Maps" in Settings for map access without internet.' },
    { q:'How do I download audio guides?', a:'Open any place details, go to the "Audio Guide" tab, and tap the download icon next to each track.' },
    { q:'Is the app free to use?', a:'Yes, Virasat is completely free. Some premium audio guides may require a subscription in the future.' },
  ]
  return (
    <div className="screen">
      <AppHeader title="Help & Support" onBack={() => go('profile')}/>
      <div className="screen-scroll" style={{ background:'var(--bg)' }}>
        <div style={{ padding:'16px 20px 8px', fontSize:13, color:'var(--text-secondary)', fontWeight:600 }}>FREQUENTLY ASKED QUESTIONS</div>
        <div style={{ background:'#fff', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ borderBottom: i<faqs.length-1 ? '1px solid var(--border)':'none' }}>
              <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 20px', cursor:'pointer' }}
                onClick={() => setOpen(open===i ? null : i)}>
                <span style={{ fontSize:14, fontWeight:500, color:'var(--text)', flex:1, paddingRight:8 }}>{faq.q}</span>
                <ChevronRight size={16} color="#ccc" style={{ transform: open===i ? 'rotate(90deg)':'none', transition:'transform 0.2s', flexShrink:0 }}/>
              </div>
              {open===i && (
                <div style={{ padding:'0 20px 14px', fontSize:13, color:'var(--text-secondary)', lineHeight:1.7 }}>{faq.a}</div>
              )}
            </div>
          ))}
        </div>

        <div style={{ padding:'16px 20px 8px', fontSize:13, color:'var(--text-secondary)', fontWeight:600 }}>CONTACT US</div>
        <div style={{ background:'#fff', borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
          {[
            { icon: Mail,          label:'Email Us', sub:'support@virasat.app' },
            { icon: Phone,         label:'Call Us',  sub:'+91 80-4567-8900' },
            { icon: MessageCircle, label:'Live Chat', sub:'Available 9AM–6PM' },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} className="profile-menu-item">
              <div className="profile-menu-left">
                <div style={{ width:34, height:34, background:'#FFF5EB', borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Icon size={17} color="var(--primary)"/>
                </div>
                <div>
                  <div style={{ fontSize:14, color:'var(--text)' }}>{label}</div>
                  <div style={{ fontSize:12, color:'var(--text-secondary)' }}>{sub}</div>
                </div>
              </div>
              <ChevronRight size={16} color="#ccc"/>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── 17. ABOUT ───────────────────────────────────────────────────────────────
function AboutScreen({ go }: { go: (s: Screen) => void }) {
  return (
    <div className="screen">
      <AppHeader title="About Us" onBack={() => go('profile')}/>
      <div className="screen-scroll" style={{ background:'var(--bg)' }}>
        <div style={{ padding:'30px 20px', textAlign:'center', background:'#fff', borderBottom:'1px solid var(--border)' }}>
          <div style={{ width:70, height:70, background:'var(--primary)', borderRadius:18, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 14px' }}>
            <svg viewBox="0 0 24 24" width={36} height={36} fill="none">
              <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" fill="white" opacity={0.9}/>
            </svg>
          </div>
          <div style={{ fontSize:20, fontWeight:800, color:'var(--text)' }}>Virasat – Namma Guide</div>
          <div style={{ fontSize:13, color:'var(--text-secondary)', marginTop:4 }}>Version 1.0.0</div>
          <div style={{ fontSize:14, color:'var(--text)', marginTop:16, lineHeight:1.75 }}>
            Virasat (Heritage) is a digital companion app for exploring the rich cultural and historical treasures of Karnataka. Our mission is to make heritage accessible, engaging, and educational for everyone.
          </div>
        </div>
        <div style={{ background:'#fff', marginTop:8, borderTop:'1px solid var(--border)', borderBottom:'1px solid var(--border)' }}>
          {[
            { icon: ShieldCheck, label:'Privacy Policy' },
            { icon: FileText,    label:'Terms of Service' },
            { icon: Globe,       label:'Visit Website' },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="profile-menu-item">
              <div className="profile-menu-left">
                <div style={{ width:34, height:34, background:'#FFF5EB', borderRadius:9, display:'flex', alignItems:'center', justifyContent:'center' }}>
                  <Icon size={17} color="var(--primary)"/>
                </div>
                {label}
              </div>
              <ChevronRight size={16} color="#ccc"/>
            </div>
          ))}
        </div>
        <div style={{ padding:'24px 20px', textAlign:'center', fontSize:12, color:'var(--text-secondary)' }}>
          Made with ❤️ in Karnataka, India<br/>© 2024 Virasat. All rights reserved.
        </div>
      </div>
    </div>
  )
}

// ─── ROOT APP ────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState<Screen>('home')
  const [selectedPlace, setSelectedPlace] = useState<any>(allPlaces[0])
  const [fromScreen, setFromScreen] = useState<Screen>('home')
  const [favs, setFavs] = useState<Set<number>>(() => {
    try {
      const saved = localStorage.getItem('virasat_favs')
      return saved ? new Set(JSON.parse(saved) as number[]) : new Set([1, 3, 4])
    } catch { return new Set([1, 3, 4]) }
  })
  const [lang, setLang] = useState(() => localStorage.getItem('virasat_lang') || 'English')
  const [checkins, setCheckins] = useState<any[]>(() => {
    try {
      const saved = localStorage.getItem('virasat_checkins')
      return saved ? JSON.parse(saved) : []
    } catch { return [] }
  })

  const go = (s: Screen, place?: any) => {
    if (place) {
      setFromScreen(screen)
      setSelectedPlace(place)
    }
    setScreen(s)
  }

  const toggleFav = (id: number) => {
    setFavs(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      localStorage.setItem('virasat_favs', JSON.stringify([...next]))
      return next
    })
  }

  const handleSetLang = (l: string) => {
    localStorage.setItem('virasat_lang', l)
    setLang(l)
  }

  const addCheckin = (place: any) => {
    setCheckins(prev => {
      const next = [{
        place,
        time: new Date().toLocaleDateString('en-IN', { day:'numeric', month:'long', year:'numeric' }) +
              ', ' + new Date().toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' }),
      }, ...prev]
      localStorage.setItem('virasat_checkins', JSON.stringify(next))
      return next
    })
  }

  return (
    <div className="phone-shell">
      {screen !== 'qr' && <StatusBar />}

      {screen === 'home'       && <HomeScreen       go={go} favs={favs} toggleFav={toggleFav} />}
      {screen === 'search'     && <SearchScreen     go={go} favs={favs} toggleFav={toggleFav} />}
      {screen === 'nearby'     && <NearbyScreen     go={go} favs={favs} toggleFav={toggleFav} />}
      {screen === 'place'      && <PlaceScreen      go={go} place={selectedPlace} favs={favs} toggleFav={toggleFav} from={fromScreen} />}
      {screen === 'qr'         && <QRScreen         go={go} />}
      {screen === 'audio'      && <AudioScreen      go={go} />}
      {screen === 'language'   && <LanguageScreen   go={go} selected={lang} setSelected={handleSetLang} />}
      {screen === 'map'        && <MapViewScreen    go={go} />}
      {screen === 'checkin'    && <CheckinScreen    go={go} addCheckin={addCheckin} />}
      {screen === 'checkins'   && <CheckinsScreen   go={go} checkins={checkins} />}
      {screen === 'favourites' && <FavouritesScreen go={go} favs={favs} toggleFav={toggleFav} />}
      {screen === 'profile'    && <ProfileScreen    go={go} lang={lang} checkins={checkins} favs={favs} />}
      {screen === 'categories' && <CategoriesScreen go={go} favs={favs} toggleFav={toggleFav} />}
      {screen === 'events'     && <EventsScreen     go={go} />}
      {screen === 'settings'   && <SettingsScreen   go={go} />}
      {screen === 'help'       && <HelpScreen       go={go} />}
      {screen === 'about'      && <AboutScreen      go={go} />}
    </div>
  )
}

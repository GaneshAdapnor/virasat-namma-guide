import type { Place, Event, Track } from '../types'

export const allPlaces: Place[] = [
  { id: 1, name: 'Hampi Heritage Site',      loc: 'Koppal, Karnataka',         dist: '2.1 km',  img: 'hampi',  cat: 'Temples',        fee: '₹40 / ₹600',  time: '6:00 AM – 6:00 PM',  season: 'Oct–Mar'  },
  { id: 2, name: 'Badami Caves',              loc: 'Bagalkote, Karnataka',      dist: '3.8 km',  img: 'badami', cat: 'Caves',           fee: '₹25 / ₹300',  time: '8:00 AM – 5:30 PM',  season: 'Nov–Feb'  },
  { id: 3, name: 'Aihole Temples',            loc: 'Bagalkote, Karnataka',      dist: '5.2 km',  img: 'aihole', cat: 'Temples',         fee: '₹15 / ₹200',  time: '6:00 AM – 6:00 PM',  season: 'Oct–Feb'  },
  { id: 4, name: 'Gokarna Mahabaleshwar',     loc: 'Uttara Kannada, Karnataka', dist: '7.4 km',  img: 'gokarna',cat: 'Temples',         fee: 'Free',         time: '5:00 AM – 9:00 PM',  season: 'Nov–Mar'  },
  { id: 5, name: 'Belur Chennakeshava',       loc: 'Hassan, Karnataka',         dist: '12.3 km', img: 'belur',  cat: 'Temples',         fee: 'Free',         time: '7:00 AM – 8:00 PM',  season: 'All Year' },
  { id: 6, name: 'Chitradurga Fort',          loc: 'Chitradurga, Karnataka',    dist: '15.1 km', img: 'hampi',  cat: 'Fort & Palaces',  fee: '₹20 / ₹200',  time: '6:00 AM – 6:00 PM',  season: 'Oct–Feb'  },
  { id: 7, name: 'Mysore Palace',             loc: 'Mysuru, Karnataka',         dist: '18.4 km', img: 'badami', cat: 'Fort & Palaces',  fee: '₹70 / ₹200',  time: '10:00 AM – 5:30 PM', season: 'All Year' },
  { id: 8, name: 'Indian Music Museum',       loc: 'Bengaluru, Karnataka',      dist: '21.0 km', img: 'aihole', cat: 'Museums',         fee: '₹50 / ₹100',  time: '9:00 AM – 5:00 PM',  season: 'All Year' },
]

export const events: Event[] = [
  { name: 'Hampi Utsav',       date: 'Nov 3–5, 2024',  img: 'hampi',  loc: 'Hampi, Karnataka'    },
  { name: 'Heritage Walk',     date: 'Oct 15, 2024',   img: 'badami', loc: 'Badami, Karnataka'   },
  { name: 'Cultural Night',    date: 'Oct 20, 2024',   img: 'aihole', loc: 'Mysuru, Karnataka'   },
  { name: 'Folk Art Festival', date: 'Dec 1–3, 2024',  img: 'gokarna',loc: 'Dharwad, Karnataka'  },
  { name: 'Temple Run 5K',     date: 'Nov 18, 2024',   img: 'belur',  loc: 'Belur, Karnataka'    },
]

export const playlist: Track[] = [
  { name: 'Introduction',      dur: '5:20', place: 'Hampi Heritage Site' },
  { name: 'Virupaksha Temple', dur: '4:45', place: 'Hampi Heritage Site' },
  { name: 'Vittala Temple',    dur: '6:10', place: 'Hampi Heritage Site' },
  { name: 'Royal Enclosure',   dur: '3:50', place: 'Hampi Heritage Site' },
  { name: 'Elephant Stables',  dur: '2:55', place: 'Hampi Heritage Site' },
]

export const langs = ['English', 'ಕನ್ನಡ (Kannada)', 'हिन्दी (Hindi)', 'தமிழ் (Tamil)', 'తెలుగు (Telugu)']

export const placeImgUrls: Record<string, string> = {
  hampi:   'https://picsum.photos/seed/hampi-temple/640/400',
  badami:  'https://picsum.photos/seed/badami-caves/640/400',
  aihole:  'https://picsum.photos/seed/aihole-ruins/640/400',
  gokarna: 'https://picsum.photos/seed/gokarna-coast/640/400',
  belur:   'https://picsum.photos/seed/belur-temple/640/400',
}

export const eventImgUrls: Record<string, string> = {
  'Hampi Utsav':       'https://picsum.photos/seed/hampi-festival/640/400',
  'Heritage Walk':     'https://picsum.photos/seed/heritage-walk/640/400',
  'Cultural Night':    'https://picsum.photos/seed/cultural-night/640/400',
  'Folk Art Festival': 'https://picsum.photos/seed/folk-art/640/400',
  'Temple Run 5K':     'https://picsum.photos/seed/temple-run/640/400',
}

export const placeColors: Record<string, string> = {
  hampi: '#C4A882', badami: '#B8956A', aihole: '#D4B896', gokarna: '#8AB5A0', belur: '#C9A96E',
}

export const guideTexts: string[] = [
  "Welcome to Hampi Heritage Site, a UNESCO World Heritage Site in Koppal, Karnataka. Once the royal capital of the Vijayanagara Empire in the 14th to 16th centuries, Hampi rugged landscape is scattered with over 1600 ancient monuments, temples, and ruins.",
  "The Virupaksha Temple is one of India oldest continuously functioning temples, dedicated to Lord Shiva. Its towering 50 metre gopuram has stood for over 1300 years and remains an active place of worship even today.",
  "The Vittala Temple is Hampi most breathtaking architectural masterpiece. Its famous stone chariot, a symbol of Karnataka, and musical pillars that produce distinct tones when struck are 15th century engineering marvels.",
  "The Royal Enclosure was the ceremonial heart of the Vijayanagara Empire, spanning nearly 60000 square metres. It houses the Mahanavami Dibba platform used for royal festivals and elephant processions during Dasara celebrations.",
  "The Elephant Stables are a grand row of eleven domed chambers built in the Indo-Islamic style. These stables once housed the royal war elephants and stand as a symbol of the empire multicultural architecture.",
]

export type Screen =
  | 'home' | 'nearby' | 'place' | 'qr' | 'audio' | 'language'
  | 'map' | 'checkin' | 'favourites' | 'profile' | 'categories'
  | 'events' | 'search' | 'settings' | 'help' | 'about' | 'checkins'

export interface Place {
  id: number
  name: string
  loc: string
  dist: string
  img: string
  cat: string
  fee: string
  time: string
  season: string
}

export interface Event {
  name: string
  date: string
  img: string
  loc: string
}

export interface Track {
  name: string
  dur: string
  place: string
}

export interface CheckIn {
  place: Place
  time: string
}

export interface TastingNotes {
  aroma: string
  palate: string
  pairing: string
}

export interface Wine {
  id: string
  brand: 'DISSTRESSO' | 'ARGAMAK'
  name: string
  type: 'Dry' | 'Semi-dry' | 'Semi-sweet' | 'Sweet'
  color: 'Red' | 'White' | 'Rosé'
  alc_vol: string
  sugar_content: string
  temp_service: string
  calories: string
  volumes: string[]
  tasting_notes: TastingNotes
  description: string
}

export interface WinesData {
  wines: Wine[]
}

export type WineFilter = 'All' | 'Red' | 'White' | 'Rosé'

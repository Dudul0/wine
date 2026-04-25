import type { Wine, WinesData } from '@/types/wine'

// Static import for build-time data
import winesData from '@/public/data/wines.json'

/**
 * Get all wines from the JSON data
 * This can be easily swapped with a fetch('/api/wines') call later
 */
export function getWines(): Wine[] {
  return (winesData as WinesData).wines
}

/**
 * Get a single wine by ID
 */
export function getWineById(id: string): Wine | undefined {
  return getWines().find(wine => wine.id === id)
}

/**
 * Get wines filtered by color
 */
export function getWinesByColor(color: 'Red' | 'White' | 'Rosé'): Wine[] {
  return getWines().filter(wine => wine.color === color)
}

/**
 * Get wines filtered by brand
 */
export function getWinesByBrand(brand: 'DISSTRESSO' | 'ARGAMAK'): Wine[] {
  return getWines().filter(wine => wine.brand === brand)
}

/**
 * Future-proof: Async version for API migration
 * Uncomment and use when migrating to Django backend
 */
// export async function fetchWines(): Promise<Wine[]> {
//   const response = await fetch('/api/wines')
//   const data: WinesData = await response.json()
//   return data.wines
// }

// export async function fetchWineById(id: string): Promise<Wine | null> {
//   const response = await fetch(`/api/wines/${id}`)
//   if (!response.ok) return null
//   return response.json()
// }

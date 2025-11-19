import { CardData, defaultCardData } from '../types/card'

const STORAGE_KEY = 'polafy_card_data'

export const saveCardData = (data: CardData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
  } catch (error) {
    console.error('Failed to save card data:', error)
  }
}

export const loadCardData = (): CardData => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return { ...defaultCardData, ...parsed }
    }
  } catch (error) {
    console.error('Failed to load card data:', error)
  }
  return defaultCardData
}

export const clearCardData = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error('Failed to clear card data:', error)
  }
}

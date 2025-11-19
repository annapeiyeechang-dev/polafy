export interface CardDimensions {
  width: number
  height: number
}

export const POLAROID_DIMENSIONS: CardDimensions = {
  width: 1500,
  height: 1800
}

export const calculateCardDimensions = (): CardDimensions => {
  return POLAROID_DIMENSIONS
}

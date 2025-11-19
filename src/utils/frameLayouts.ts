import { FrameLayout } from '../types/card'

export interface FrameLayoutConfig {
  id: FrameLayout
  name: string
  description: string
  aspect: string
  width: number
  height: number
  printWidth: number
  printHeight: number
}

export const frameLayouts: FrameLayoutConfig[] = [
  {
    id: 'classic',
    name: 'Classic Polaroid',
    description: 'Portrait 3:4',
    aspect: '3:4',
    width: 1500,
    height: 2000,
    printWidth: 2250,
    printHeight: 3000
  },
  {
    id: 'square',
    name: 'Square Polaroid',
    description: 'Square 1:1',
    aspect: '1:1',
    width: 1800,
    height: 1800,
    printWidth: 2400,
    printHeight: 2400
  },
  {
    id: 'wide',
    name: 'Wide Instax',
    description: 'Landscape 3:2',
    aspect: '3:2',
    width: 2100,
    height: 1400,
    printWidth: 2700,
    printHeight: 1800
  }
]

export const getFrameLayout = (layout: FrameLayout): FrameLayoutConfig => {
  return frameLayouts.find(l => l.id === layout) || frameLayouts[0]
}

export const calculateBorders = (width: number, height: number) => {
  const s = Math.min(width, height)
  return {
    side: Math.round(s * 0.06),
    top: Math.round(s * 0.06),
    bottom: Math.round(s * 0.18)
  }
}

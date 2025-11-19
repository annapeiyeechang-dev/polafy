export interface TextStyle {
  fontSize: number
  bold: boolean
  italic: boolean
  underline: boolean
  color: string
  fontFamily?: string
}

export interface ElementPosition {
  x: number
  y: number
  scale: number
  rotation: number
}

export interface TextElement {
  content: string
  style: TextStyle
  position: ElementPosition
  align: 'left' | 'center' | 'right'
}

export interface PhotoData {
  src: string
  crop: {
    x: number
    y: number
    scale: number
  }
}

export interface LayoutData {
  rotation: number
}

export type FrameLayout = 'classic' | 'square' | 'wide'

export interface CardData {
  style: string
  handwritingMode: boolean
  message: string
  messageStyle: TextStyle
  caption: string
  captionStyle: TextStyle
  showTimestamp: boolean
  timestamp: string
  backgroundColor: string
  photo: PhotoData
  layout: LayoutData
  frameLayout: FrameLayout
  elements: {
    message: TextElement
    caption: TextElement
    timestamp: TextElement
  }
}

export interface CreditPack {
  id: string
  credits: number
  price: number
  label: string
  popular?: boolean
}

export const CREDIT_PACKS: CreditPack[] = [
  { id: 'pack-10', credits: 10, price: 0.99, label: '10 Credits' },
  { id: 'pack-20', credits: 20, price: 1.59, label: '20 Credits', popular: true },
  { id: 'pack-50', credits: 50, price: 2.99, label: '50 Credits' }
]

export const defaultCardData: CardData = {
  style: 'Timeless Simplicity',
  handwritingMode: true,
  message: '',
  messageStyle: {
    fontSize: 48,
    bold: true,
    italic: false,
    underline: false,
    color: '#1E293B',
    fontFamily: "'DM Serif Display', serif"
  },
  caption: '',
  captionStyle: {
    fontSize: 24,
    bold: false,
    italic: false,
    underline: false,
    color: '#1E293B',
    fontFamily: "'Inter', sans-serif"
  },
  showTimestamp: false,
  timestamp: new Date().toISOString().split('T')[0],
  backgroundColor: '#FFFFFF',
  photo: {
    src: '',
    crop: {
      x: 0,
      y: 0,
      scale: 1
    }
  },
  layout: {
    rotation: 0
  },
  frameLayout: 'classic',
  elements: {
    message: {
      content: '',
      style: {
        fontSize: 48,
        bold: true,
        italic: false,
        underline: false,
        color: '#1E293B',
        fontFamily: "'DM Serif Display', serif"
      },
      position: { x: 0.5, y: 0.5, scale: 1, rotation: 0 },
      align: 'center'
    },
    caption: {
      content: '',
      style: {
        fontSize: 24,
        bold: false,
        italic: false,
        underline: false,
        color: '#1E293B',
        fontFamily: "'Inter', sans-serif"
      },
      position: { x: 0.5, y: 0.88, scale: 1, rotation: 0 },
      align: 'center'
    },
    timestamp: {
      content: '',
      style: {
        fontSize: 18,
        bold: false,
        italic: false,
        underline: false,
        color: '#1E293B',
        fontFamily: "'Inter', sans-serif"
      },
      position: { x: 0.85, y: 0.95, scale: 1, rotation: 0 },
      align: 'right'
    }
  }
}

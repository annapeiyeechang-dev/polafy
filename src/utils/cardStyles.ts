import { CardData } from '../types/card'

export interface StyleConfig {
  name: string
  category: 'minimal' | 'bold' | 'artistic'
  description: string
  fontHead: string
  fontBody: string
  backgroundColor: string
  textColor: string
  accentColor: string
  mood: string
}

export interface StyleCategory {
  id: string
  name: string
  description: string
  icon: string
  color: string
}

export const styleCategories: StyleCategory[] = [
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean, calm, timeless',
    icon: '🩶',
    color: 'from-gray-400 to-gray-600'
  },
  {
    id: 'bold',
    name: 'Bold',
    description: 'Modern, eye-catching',
    icon: '⚫',
    color: 'from-purple-500 to-pink-600'
  },
  {
    id: 'artistic',
    name: 'Artistic',
    description: 'Organic, expressive',
    icon: '🎨',
    color: 'from-orange-400 to-red-500'
  }
]

export const cardStyles: StyleConfig[] = [
  // MINIMAL CATEGORY
  {
    name: 'Timeless Simplicity',
    category: 'minimal',
    description: 'White space, quiet luxury',
    fontHead: "'DM Serif Display', serif",
    fontBody: "'Inter', sans-serif",
    backgroundColor: '#FFFFFF',
    textColor: '#1E293B',
    accentColor: '#CBD5E1',
    mood: 'Simplicity over decoration'
  },
  {
    name: 'Subtle Elegance',
    category: 'minimal',
    description: 'Understated grace',
    fontHead: "'Playfair Display', serif",
    fontBody: "'Lora', sans-serif",
    backgroundColor: '#FAF7F2',
    textColor: '#3F3F46',
    accentColor: '#D4B996',
    mood: 'Delicate serif charm'
  },
  
  // BOLD CATEGORY
  {
    name: 'Dramatic Contrast',
    category: 'bold',
    description: 'Black-and-white intensity',
    fontHead: "'Poppins', sans-serif",
    fontBody: "'Roboto', sans-serif",
    backgroundColor: '#000000',
    textColor: '#FFFFFF',
    accentColor: '#FACC15',
    mood: 'Spotlight energy'
  },
  {
    name: 'Modern Vibes',
    category: 'bold',
    description: 'Tech-inspired freshness',
    fontHead: "'Montserrat Alternates', sans-serif",
    fontBody: "'Open Sans', sans-serif",
    backgroundColor: '#F8FAFC',
    textColor: '#0F172A',
    accentColor: '#3B82F6',
    mood: 'Clean geometry, confident tone'
  },
  
  // ARTISTIC CATEGORY
  {
    name: 'Full Spectrum',
    category: 'artistic',
    description: 'Colorful creativity',
    fontHead: "'Dancing Script', cursive",
    fontBody: "'Quicksand', sans-serif",
    backgroundColor: 'linear-gradient(135deg, #FFDEE9 0%, #B5FFFC 100%)',
    textColor: '#1E293B',
    accentColor: '#F472B6',
    mood: 'Joyful, expressive brushwork'
  },
  {
    name: 'Personal Touch',
    category: 'artistic',
    description: 'Handcrafted warmth',
    fontHead: "'Caveat', cursive",
    fontBody: "'Patrick Hand', cursive",
    backgroundColor: '#FFFDF7',
    textColor: '#3F3F46',
    accentColor: '#E879F9',
    mood: 'Personal handwriting feel'
  }
]

export const getStylesByCategory = (categoryId: string): StyleConfig[] => {
  return cardStyles.filter(style => style.category === categoryId)
}

export const getStyleConfig = (styleName: string): StyleConfig => {
  return cardStyles.find(s => s.name === styleName) || cardStyles[0]
}

export const applyStyleToCard = (cardData: CardData, styleName: string): CardData => {
  const style = getStyleConfig(styleName)
  
  return {
    ...cardData,
    style: styleName,
    backgroundColor: style.backgroundColor,
    elements: {
      message: {
        ...cardData.elements.message,
        style: {
          ...cardData.elements.message.style,
          color: style.textColor,
          fontFamily: style.fontHead
        }
      },
      caption: {
        ...cardData.elements.caption,
        style: {
          ...cardData.elements.caption.style,
          color: style.textColor,
          fontFamily: style.fontBody
        }
      },
      timestamp: {
        ...cardData.elements.timestamp,
        style: {
          ...cardData.elements.timestamp.style,
          color: style.textColor,
          fontFamily: style.fontBody
        }
      }
    }
  }
}

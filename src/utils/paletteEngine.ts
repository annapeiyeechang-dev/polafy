export interface ColorPalette {
  primary: string
  secondary: string
  accent: string
  text: string
}

export const extractPalette = async (imageSrc: string): Promise<ColorPalette> => {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'Anonymous'
    img.onload = () => {
      const canvas = document.createElement('canvas')
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        resolve(getDefaultPalette('Auto'))
        return
      }

      canvas.width = img.width
      canvas.height = img.height
      ctx.drawImage(img, 0, 0)

      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
      const data = imageData.data
      
      let r = 0, g = 0, b = 0
      const sampleSize = 10
      
      for (let i = 0; i < data.length; i += 4 * sampleSize) {
        r += data[i]
        g += data[i + 1]
        b += data[i + 2]
      }
      
      const pixels = data.length / (4 * sampleSize)
      r = Math.floor(r / pixels)
      g = Math.floor(g / pixels)
      b = Math.floor(b / pixels)

      const primary = `rgb(${r}, ${g}, ${b})`
      const secondary = `rgb(${Math.min(r + 40, 255)}, ${Math.min(g + 40, 255)}, ${Math.min(b + 40, 255)})`
      const accent = `rgb(${Math.max(r - 40, 0)}, ${Math.max(g - 40, 0)}, ${Math.max(b - 40, 0)})`
      
      const brightness = (r * 299 + g * 587 + b * 114) / 1000
      const text = brightness > 128 ? '#1a1a1a' : '#ffffff'

      resolve({ primary, secondary, accent, text })
    }
    img.onerror = () => {
      resolve(getDefaultPalette('Auto'))
    }
    img.src = imageSrc
  })
}

export const getDefaultPalette = (paletteName: string): ColorPalette => {
  const palettes: Record<string, ColorPalette> = {
    'Auto': {
      primary: '#8b7355',
      secondary: '#c4a57b',
      accent: '#5a4a3a',
      text: '#1a1a1a'
    },
    'Warm': {
      primary: '#d4745e',
      secondary: '#f4a582',
      accent: '#b85a45',
      text: '#1a1a1a'
    },
    'Cool': {
      primary: '#5b8fa3',
      secondary: '#8bb8cc',
      accent: '#3d6b7d',
      text: '#1a1a1a'
    },
    'Monochrome': {
      primary: '#6b6b6b',
      secondary: '#9b9b9b',
      accent: '#3b3b3b',
      text: '#1a1a1a'
    },
    'Brand': {
      primary: '#6366f1',
      secondary: '#a5b4fc',
      accent: '#4338ca',
      text: '#1a1a1a'
    }
  }

  return palettes[paletteName] || palettes['Auto']
}

export const ensureContrast = (textColor: string, bgColor: string): string => {
  const getRelativeLuminance = (color: string): number => {
    const rgb = color.match(/\d+/g)?.map(Number) || [0, 0, 0]
    const [r, g, b] = rgb.map(val => {
      const sRGB = val / 255
      return sRGB <= 0.03928 ? sRGB / 12.92 : Math.pow((sRGB + 0.055) / 1.055, 2.4)
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }

  const l1 = getRelativeLuminance(textColor)
  const l2 = getRelativeLuminance(bgColor)
  const contrast = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)

  if (contrast < 4.5) {
    return l2 > 0.5 ? '#1a1a1a' : '#ffffff'
  }

  return textColor
}

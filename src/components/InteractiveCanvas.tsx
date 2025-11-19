import React, { useRef, useEffect, useState } from 'react'
import { CardData } from '../types/card'
import { Move, ZoomIn, ZoomOut, RotateCw, RotateCcw, Download } from 'lucide-react'
import { getStyleConfig } from '../utils/cardStyles'
import { getFrameLayout, calculateBorders } from '../utils/frameLayouts'
import { useToast } from './Toast'
import { deductCredit } from '../utils/credits'
import DownloadModal from './DownloadModal'

interface InteractiveCanvasProps {
  cardData: CardData
  updateCardData: (updates: Partial<CardData>) => void
  width: number
  height: number
}

type DraggableElement = 
  | { type: 'photo' }
  | { type: 'message' }
  | { type: 'caption' }
  | { type: 'timestamp' }

const InteractiveCanvas: React.FC<InteractiveCanvasProps> = ({ 
  cardData, 
  updateCardData,
  width,
  height 
}) => {
  const { showToast } = useToast()
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedElement, setSelectedElement] = useState<DraggableElement | null>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })
  const [fontsLoaded, setFontsLoaded] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [showDownloadModal, setShowDownloadModal] = useState(false)
  const imageRef = useRef<HTMLImageElement | null>(null)

  // Load fonts
  useEffect(() => {
    const fonts = [
      new FontFace('DM Serif Display', "url(https://fonts.gstatic.com/s/dmserifDisplay/v15/-nFnOHM81r4j6k0gjAW3mujVU2B2K_d709jy92k.woff2)"),
      new FontFace('Inter', "url(https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2)"),
      new FontFace('Playfair Display', "url(https://fonts.gstatic.com/s/playfairdisplay/v37/nuFvD-vYSZviVYUb_rj3ij__anPXJzDwcbmjWBN2PKdFvUDQZNLo_U2r.woff2)"),
      new FontFace('Lora', "url(https://fonts.gstatic.com/s/lora/v35/0QI6MX1D_JOuGQbT0gvTJPa787weuxJBkq0.woff2)"),
      new FontFace('Poppins', "url(https://fonts.gstatic.com/s/poppins/v21/pxiEyp8kv8JHgFVrJJfecnFHGPc.woff2)"),
      new FontFace('Roboto', "url(https://fonts.gstatic.com/s/roboto/v32/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2)"),
      new FontFace('Montserrat Alternates', "url(https://fonts.gstatic.com/s/montserratalternates/v17/mFThWacfw6zH4dthXcyms1lPpC8I_b0juU0xiKfVKphL03l4.woff2)"),
      new FontFace('Open Sans', "url(https://fonts.gstatic.com/s/opensans/v40/memSYaGs126MiZpBA-UvWbX2vVnXBbObj2OVZyOOSr4dVJWUgsjZ0B4gaVI.woff2)"),
      new FontFace('Dancing Script', "url(https://fonts.gstatic.com/s/dancingscript/v25/If2cXTr6YS-zF4S-kcSWSVi_sxjsohD9F50Ruu7BMSoHTeB9ptDqpw.woff2)"),
      new FontFace('Quicksand', "url(https://fonts.gstatic.com/s/quicksand/v31/6xK-dSZaM9iE8KbpRA_LJ3z8mH9BOJvgkP8o58a-wg.woff2)"),
      new FontFace('Caveat', "url(https://fonts.gstatic.com/s/caveat/v18/WnznHAc5bAfYB2QRah7pcpNvOx-pjfJ9eIipYQ.woff2)"),
      new FontFace('Patrick Hand', "url(https://fonts.gstatic.com/s/patrickhand/v23/LDI1apSQOAYtSuYWp8ZhfYeMWcjKm7sp8g.woff2)")
    ]

    Promise.all(fonts.map(font => font.load()))
      .then(loadedFonts => {
        loadedFonts.forEach(font => document.fonts.add(font))
        setFontsLoaded(true)
      })
      .catch(error => {
        console.error('Font loading error:', error)
        setFontsLoaded(true)
      })
  }, [])

  useEffect(() => {
    if (cardData.photo.src) {
      const img = new Image()
      img.crossOrigin = 'anonymous'
      
      img.onload = () => {
        imageRef.current = img
        setImageLoaded(true)
      }
      
      img.onerror = (error) => {
        console.error('Image loading error:', error)
        setImageLoaded(false)
        imageRef.current = null
      }
      
      img.src = cardData.photo.src
    } else {
      setImageLoaded(false)
      imageRef.current = null
    }
  }, [cardData.photo.src])

  useEffect(() => {
    if (fontsLoaded) {
      drawCard(false)
    }
  }, [cardData, width, height, fontsLoaded, imageLoaded])

  const drawCard = (withWatermark: boolean = false) => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    try {
      const frameConfig = getFrameLayout(cardData.frameLayout)
      
      // Always render at base dimensions
      const baseWidth = frameConfig.width
      const baseHeight = frameConfig.height
      
      canvas.width = baseWidth
      canvas.height = baseHeight

      const borders = calculateBorders(baseWidth, baseHeight)
      const photoX = borders.side
      const photoY = borders.top
      const photoWidth = baseWidth - borders.side * 2
      const photoHeight = baseHeight - borders.top - borders.bottom

      const styleConfig = getStyleConfig(cardData.style)

      // Draw polaroid frame
      if (styleConfig.backgroundColor.startsWith('linear-gradient')) {
        const gradient = ctx.createLinearGradient(0, 0, baseWidth, baseHeight)
        gradient.addColorStop(0, '#FFDEE9')
        gradient.addColorStop(1, '#B5FFFC')
        ctx.fillStyle = gradient
      } else {
        ctx.fillStyle = styleConfig.backgroundColor
      }
      ctx.fillRect(0, 0, baseWidth, baseHeight)

      // Draw photo area - FIXED: Check imageLoaded state properly
      if (cardData.photo.src && imageRef.current && imageLoaded) {
        const img = imageRef.current
        
        ctx.save()
        ctx.beginPath()
        ctx.rect(photoX, photoY, photoWidth, photoHeight)
        ctx.clip()

        const imgAspect = img.width / img.height
        const photoAspect = photoWidth / photoHeight

        let drawWidth, drawHeight, offsetX, offsetY

        if (imgAspect > photoAspect) {
          drawHeight = photoHeight
          drawWidth = photoHeight * imgAspect
          offsetX = photoX + (photoWidth - drawWidth) / 2
          offsetY = photoY
        } else {
          drawWidth = photoWidth
          drawHeight = photoWidth / imgAspect
          offsetX = photoX
          offsetY = photoY + (photoHeight - drawHeight) / 2
        }

        // Apply crop transformations
        ctx.translate(photoX + photoWidth / 2, photoY + photoHeight / 2)
        ctx.scale(cardData.photo.crop.scale, cardData.photo.crop.scale)
        ctx.translate(
          -photoX - photoWidth / 2 + cardData.photo.crop.x * photoWidth,
          -photoY - photoHeight / 2 + cardData.photo.crop.y * photoHeight
        )
        
        // Draw the image
        ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
        ctx.restore()
      } else {
        // Draw placeholder if no photo
        if (styleConfig.backgroundColor.startsWith('linear-gradient')) {
          const gradient = ctx.createLinearGradient(photoX, photoY, photoX + photoWidth, photoY + photoHeight)
          gradient.addColorStop(0, '#FFDEE9')
          gradient.addColorStop(1, '#B5FFFC')
          ctx.fillStyle = gradient
        } else {
          ctx.fillStyle = styleConfig.backgroundColor
        }
        ctx.fillRect(photoX, photoY, photoWidth, photoHeight)
      }

      // Draw text elements
      drawTextElements(ctx, baseWidth, baseHeight, borders, styleConfig, 1)

      // Draw watermark if needed
      if (withWatermark) {
        ctx.save()
        ctx.font = '16px Inter, sans-serif'
        ctx.fillStyle = 'rgba(0, 0, 0, 0.4)'
        ctx.textAlign = 'center'
        ctx.fillText('created by Polafy', baseWidth / 2, baseHeight - 20)
        ctx.restore()
      }

      // Draw polaroid shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.12)'
      ctx.shadowBlur = 24
      ctx.shadowOffsetY = 12
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.05)'
      ctx.lineWidth = 1
      ctx.strokeRect(0, 0, baseWidth, baseHeight)
      ctx.shadowColor = 'transparent'
    } catch (error) {
      console.error('Canvas drawing error:', error)
    }
  }

  const drawTextElements = (
    ctx: CanvasRenderingContext2D,
    canvasWidth: number,
    canvasHeight: number,
    borders: { side: number; top: number; bottom: number },
    styleConfig: any,
    fontScale: number = 1
  ) => {
    const elements = [
      { key: 'message', element: cardData.elements.message, font: styleConfig.fontHead },
      { key: 'caption', element: cardData.elements.caption, font: styleConfig.fontBody },
      { key: 'timestamp', element: cardData.elements.timestamp, font: styleConfig.fontBody }
    ]

    elements.forEach(({ element, font }) => {
      if (!element.content) return

      try {
        ctx.save()
        const x = element.position.x * canvasWidth
        const y = element.position.y * canvasHeight

        ctx.translate(x, y)
        ctx.scale(element.position.scale, element.position.scale)
        ctx.rotate((element.position.rotation * Math.PI) / 180)

        const textColor = styleConfig.textColor
        ctx.fillStyle = textColor

        const fontWeight = element.style.bold ? 'bold' : 'normal'
        const fontStyle = element.style.italic ? 'italic' : 'normal'
        const fontSize = element.style.fontSize * fontScale
        ctx.font = `${fontStyle} ${fontWeight} ${fontSize}px ${font}`
        ctx.textAlign = element.align
        ctx.textBaseline = 'middle'

        const lines = element.content.split('\n')
        const lineHeight = fontSize + (10 * fontScale)
        
        lines.forEach((line, i) => {
          const lineY = i * lineHeight
          ctx.fillText(line, 0, lineY)

          if (element.style.underline) {
            const lineWidth = ctx.measureText(line).width
            ctx.strokeStyle = textColor
            ctx.lineWidth = 2 * fontScale
            ctx.beginPath()
            const underlineX = element.align === 'center' ? -lineWidth / 2 : 0
            ctx.moveTo(underlineX, lineY + fontSize / 2 + (3 * fontScale))
            ctx.lineTo(underlineX + lineWidth, lineY + fontSize / 2 + (3 * fontScale))
            ctx.stroke()
          }
        })

        ctx.restore()
      } catch (error) {
        console.error('Text drawing error:', error)
      }
    })
  }

  const getEventCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    if ('touches' in e) {
      return {
        clientX: e.touches[0].clientX,
        clientY: e.touches[0].clientY
      }
    }
    return {
      clientX: e.clientX,
      clientY: e.clientY
    }
  }

  const handleStart = (e: React.MouseEvent | React.TouchEvent, element: DraggableElement) => {
    e.preventDefault()
    e.stopPropagation()
    const coords = getEventCoordinates(e)
    setSelectedElement(element)
    setIsDragging(true)
    setDragStart({ x: coords.clientX, y: coords.clientY })
  }

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging || !selectedElement || !containerRef.current) return

    e.preventDefault()
    const coords = getEventCoordinates(e)
    const rect = containerRef.current.getBoundingClientRect()
    const deltaX = (coords.clientX - dragStart.x) / rect.width
    const deltaY = (coords.clientY - dragStart.y) / rect.height

    if (selectedElement.type === 'photo') {
      updateCardData({
        photo: {
          ...cardData.photo,
          crop: {
            ...cardData.photo.crop,
            x: cardData.photo.crop.x + deltaX,
            y: cardData.photo.crop.y + deltaY
          }
        }
      })
    } else {
      const element = cardData.elements[selectedElement.type]
      updateCardData({
        elements: {
          ...cardData.elements,
          [selectedElement.type]: {
            ...element,
            position: {
              ...element.position,
              x: Math.max(0, Math.min(1, element.position.x + deltaX)),
              y: Math.max(0, Math.min(1, element.position.y + deltaY))
            }
          }
        }
      })
    }

    setDragStart({ x: coords.clientX, y: coords.clientY })
  }

  const handleEnd = () => {
    setIsDragging(false)
  }

  const handleScale = (delta: number) => {
    if (!selectedElement) return

    if (selectedElement.type === 'photo') {
      updateCardData({
        photo: {
          ...cardData.photo,
          crop: {
            ...cardData.photo.crop,
            scale: Math.max(0.5, Math.min(3, cardData.photo.crop.scale + delta))
          }
        }
      })
    } else {
      const element = cardData.elements[selectedElement.type]
      updateCardData({
        elements: {
          ...cardData.elements,
          [selectedElement.type]: {
            ...element,
            position: {
              ...element.position,
              scale: Math.max(0.5, Math.min(3, element.position.scale + delta))
            }
          }
        }
      })
    }
  }

  const handleRotate = (direction: 'cw' | 'ccw') => {
    if (!selectedElement || selectedElement.type === 'photo') return

    const element = cardData.elements[selectedElement.type]
    const rotationDelta = direction === 'cw' ? 15 : -15
    
    updateCardData({
      elements: {
        ...cardData.elements,
        [selectedElement.type]: {
          ...element,
          position: {
            ...element.position,
            rotation: (element.position.rotation + rotationDelta + 360) % 360
          }
        }
      }
    })
  }

  const downloadCanvas = (withWatermark: boolean, exportScale: number = 1) => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const frameConfig = getFrameLayout(cardData.frameLayout)
    
    const baseWidth = frameConfig.width
    const baseHeight = frameConfig.height
    
    canvas.width = baseWidth * exportScale
    canvas.height = baseHeight * exportScale

    const borders = calculateBorders(canvas.width, canvas.height)
    const photoX = borders.side
    const photoY = borders.top
    const photoWidth = canvas.width - borders.side * 2
    const photoHeight = canvas.height - borders.top - borders.bottom

    const styleConfig = getStyleConfig(cardData.style)

    // Draw frame
    if (styleConfig.backgroundColor.startsWith('linear-gradient')) {
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height)
      gradient.addColorStop(0, '#FFDEE9')
      gradient.addColorStop(1, '#B5FFFC')
      ctx.fillStyle = gradient
    } else {
      ctx.fillStyle = styleConfig.backgroundColor
    }
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Draw photo
    if (cardData.photo.src && imageRef.current && imageLoaded) {
      const img = imageRef.current
      
      ctx.save()
      ctx.beginPath()
      ctx.rect(photoX, photoY, photoWidth, photoHeight)
      ctx.clip()

      const imgAspect = img.width / img.height
      const photoAspect = photoWidth / photoHeight

      let drawWidth, drawHeight, offsetX, offsetY

      if (imgAspect > photoAspect) {
        drawHeight = photoHeight
        drawWidth = photoHeight * imgAspect
        offsetX = photoX + (photoWidth - drawWidth) / 2
        offsetY = photoY
      } else {
        drawWidth = photoWidth
        drawHeight = photoWidth / imgAspect
        offsetX = photoX
        offsetY = photoY + (photoHeight - drawHeight) / 2
      }

      ctx.translate(photoX + photoWidth / 2, photoY + photoHeight / 2)
      ctx.scale(cardData.photo.crop.scale, cardData.photo.crop.scale)
      ctx.translate(
        -photoX - photoWidth / 2 + cardData.photo.crop.x * photoWidth,
        -photoY - photoHeight / 2 + cardData.photo.crop.y * photoHeight
      )
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)
      ctx.restore()
    }

    // Draw text with consistent scaling
    drawTextElements(ctx, canvas.width, canvas.height, borders, styleConfig, exportScale)

    // Watermark
    if (withWatermark) {
      ctx.save()
      ctx.font = `${16 * exportScale}px Inter, sans-serif`
      ctx.fillStyle = 'rgba(0, 0, 0, 0.4)'
      ctx.textAlign = 'center'
      ctx.fillText('created by Polafy', canvas.width / 2, canvas.height - (20 * exportScale))
      ctx.restore()
    }

    return canvas
  }

  const handleDownloadFree = () => {
    try {
      const canvas = downloadCanvas(true, 1)
      if (!canvas) return

      canvas.toBlob((blob) => {
        if (!blob) {
          showToast('Failed to generate image', 'error')
          return
        }

        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.download = `polafy-free-${Date.now()}.png`
        link.href = url
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
        showToast('Free e-Polaroid downloaded!', 'success')
        setShowDownloadModal(false)
      }, 'image/png', 0.95)
    } catch (error) {
      console.error('Download error:', error)
      showToast('Failed to download', 'error')
    }
  }

  const handleDownloadPremium = () => {
    if (!deductCredit()) {
      showToast('Insufficient credits', 'error')
      return
    }

    try {
      const canvas = downloadCanvas(false, 2)
      if (!canvas) return

      canvas.toBlob((blob) => {
        if (!blob) {
          showToast('Failed to generate image', 'error')
          return
        }

        const url = URL.createObjectURL(blob)
        const link = document.createElement('a')
        link.download = `polafy-premium-${Date.now()}.jpg`
        link.href = url
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        URL.revokeObjectURL(url)
        showToast('Premium Polaroid downloaded! 1 credit used.', 'success')
        setShowDownloadModal(false)
      }, 'image/jpeg', 1.0)
    } catch (error) {
      console.error('Download error:', error)
      showToast('Failed to download', 'error')
    }
  }

  const frameConfig = getFrameLayout(cardData.frameLayout)

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        className="relative bg-gray-100 rounded-lg overflow-hidden touch-none"
        style={{ aspectRatio: `${frameConfig.width}/${frameConfig.height}` }}
        onMouseMove={handleMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
        onTouchCancel={handleEnd}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full"
          style={{ 
            imageRendering: 'auto'
          }}
        />

        {cardData.photo.src && (
          <>
            <button
              className="absolute inset-0 cursor-move hover:bg-coral-500 hover:bg-opacity-10 transition-colors touch-none"
              onMouseDown={(e) => handleStart(e, { type: 'photo' })}
              onTouchStart={(e) => handleStart(e, { type: 'photo' })}
              title="Click to move photo"
            />

            {(['message', 'caption', 'timestamp'] as const).map((key) => {
              const element = cardData.elements[key]
              if (!element.content) return null

              return (
                <button
                  key={key}
                  className="absolute cursor-move hover:bg-coral-500 hover:bg-opacity-20 transition-colors rounded touch-none"
                  style={{
                    left: `${element.position.x * 100}%`,
                    top: `${element.position.y * 100}%`,
                    transform: 'translate(-50%, -50%)',
                    width: '200px',
                    height: '80px'
                  }}
                  onMouseDown={(e) => handleStart(e, { type: key })}
                  onTouchStart={(e) => handleStart(e, { type: key })}
                  title={`Click to move ${key}`}
                />
              )
            })}
          </>
        )}
      </div>

      <div className="flex items-center justify-between gap-2 p-3 bg-white rounded-lg border-2 border-coral-200">
        {selectedElement ? (
          <>
            <span className="text-sm font-medium text-gray-700">
              {selectedElement.type === 'photo' ? 'Photo' : 
               selectedElement.type.charAt(0).toUpperCase() + selectedElement.type.slice(1)}
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleScale(-0.1)}
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>

              <button
                onClick={() => handleScale(0.1)}
                className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              {selectedElement.type !== 'photo' && (
                <>
                  <button
                    onClick={() => handleRotate('ccw')}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                    title="Rotate Counter-Clockwise"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleRotate('cw')}
                    className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
                    title="Rotate Clockwise"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </>
        ) : (
          <span className="text-sm text-gray-500">Click any element to move or scale it</span>
        )}

        <button
          onClick={() => setShowDownloadModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-coral-500 to-amber-500 text-white rounded-lg font-medium hover:shadow-lg transition-all"
        >
          <Download className="w-4 h-4" />
          Download
        </button>
      </div>

      {showDownloadModal && (
        <DownloadModal
          onClose={() => setShowDownloadModal(false)}
          onDownloadFree={handleDownloadFree}
          onDownloadPremium={handleDownloadPremium}
        />
      )}
    </div>
  )
}

export default InteractiveCanvas

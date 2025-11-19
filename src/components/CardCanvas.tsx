import React, { useRef, useEffect, useState } from 'react'
import { CardData } from '../types/card'
import { POLAROID_DIMENSIONS } from '../utils/cardDimensions'
import { getStyleConfig } from '../utils/cardStyles'

interface CardCanvasProps {
  cardData: CardData
  onElementSelect?: (elementKey: keyof CardData['elements'] | null) => void
  selectedElement?: keyof CardData['elements'] | null
  onElementUpdate?: (elementKey: keyof CardData['elements'], updates: Partial<CardData['elements'][keyof CardData['elements']]>) => void
  scale?: number
}

const CardCanvas: React.FC<CardCanvasProps> = ({ 
  cardData, 
  onElementSelect,
  selectedElement,
  onElementUpdate,
  scale = 1
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { width, height } = POLAROID_DIMENSIONS
    canvas.width = width
    canvas.height = height

    // Clear canvas
    ctx.clearRect(0, 0, width, height)

    // Get style configuration
    const styleConfig = getStyleConfig(cardData.style)

    // Draw background
    const isGradient = styleConfig.backgroundColor.startsWith('linear-gradient')
    
    if (isGradient) {
      // Parse gradient for Full Spectrum style
      const gradient = ctx.createLinearGradient(0, 0, width, height)
      gradient.addColorStop(0, '#FFDEE9')
      gradient.addColorStop(1, '#B5FFFC')
      ctx.fillStyle = gradient
    } else {
      ctx.fillStyle = styleConfig.backgroundColor
    }
    ctx.fillRect(0, 0, width, height)

    // Draw polaroid border (white frame)
    const borderSize = 80
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, borderSize) // top
    ctx.fillRect(0, 0, borderSize, height) // left
    ctx.fillRect(width - borderSize, 0, borderSize, height) // right
    ctx.fillRect(0, height - borderSize * 2, width, borderSize * 2) // bottom (thicker)

    // Helper function to draw text with proper styling
    const drawText = (element: CardData['elements'][keyof CardData['elements']], isSelected: boolean, fontFamily: string) => {
      if (!element.content) return

      const x = element.position.x * width
      const y = element.position.y * height

      ctx.save()
      ctx.translate(x, y)
      ctx.rotate((element.position.rotation * Math.PI) / 180)
      ctx.scale(element.position.scale, element.position.scale)

      // Set font
      let fontStyle = ''
      if (element.style.italic) fontStyle += 'italic '
      if (element.style.bold) fontStyle += 'bold '
      
      ctx.font = `${fontStyle}${element.style.fontSize}px ${fontFamily}`
      ctx.fillStyle = element.style.color
      ctx.textAlign = element.align

      // Draw text with handwriting jitter if enabled
      if (cardData.handwritingMode) {
        const lines = element.content.split('\n')
        lines.forEach((line, i) => {
          const jitter = (Math.random() - 0.5) * 2
          ctx.fillText(line, jitter, i * element.style.fontSize * 1.2)
        })
      } else {
        const lines = element.content.split('\n')
        lines.forEach((line, i) => {
          ctx.fillText(line, 0, i * element.style.fontSize * 1.2)
        })
      }

      // Draw selection indicator with accent color
      if (isSelected) {
        ctx.strokeStyle = styleConfig.accentColor
        ctx.lineWidth = 3
        ctx.setLineDash([5, 5])
        const metrics = ctx.measureText(element.content)
        const textHeight = element.style.fontSize
        ctx.strokeRect(-metrics.width / 2 - 10, -textHeight - 10, metrics.width + 20, textHeight + 20)
      }

      ctx.restore()
    }

    // Draw elements in order with appropriate fonts
    drawText(cardData.elements.message, selectedElement === 'message', styleConfig.fontHead)
    drawText(cardData.elements.caption, selectedElement === 'caption', styleConfig.fontBody)
    drawText(cardData.elements.timestamp, selectedElement === 'timestamp', styleConfig.fontBody)

  }, [cardData, selectedElement])

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!onElementSelect) return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = (e.clientX - rect.left) / scale
    const y = (e.clientY - rect.top) / scale

    // Check which element was clicked
    const { width, height } = POLAROID_DIMENSIONS
    const elementOrder: (keyof CardData['elements'])[] = ['timestamp', 'caption', 'message']
    
    let clickedElement: keyof CardData['elements'] | null = null

    for (const key of elementOrder) {
      const element = cardData.elements[key]
      if (!element.content) continue

      const elementX = element.position.x * width
      const elementY = element.position.y * height
      
      // Simple hit detection
      const hitRadius = 100
      if (Math.abs(x - elementX) < hitRadius && Math.abs(y - elementY) < hitRadius) {
        clickedElement = key
        break
      }
    }

    onElementSelect(clickedElement)
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!selectedElement || !onElementUpdate) return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = (e.clientX - rect.left) / scale
    const y = (e.clientY - rect.top) / scale

    setIsDragging(true)
    setDragStart({ x, y })
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging || !selectedElement || !onElementUpdate) return

    const canvas = canvasRef.current
    if (!canvas) return

    const rect = canvas.getBoundingClientRect()
    const x = (e.clientX - rect.left) / scale
    const y = (e.clientY - rect.top) / scale

    const { width, height } = POLAROID_DIMENSIONS
    const element = cardData.elements[selectedElement]

    const deltaX = (x - dragStart.x) / width
    const deltaY = (y - dragStart.y) / height

    onElementUpdate(selectedElement, {
      position: {
        ...element.position,
        x: Math.max(0.1, Math.min(0.9, element.position.x + deltaX)),
        y: Math.max(0.1, Math.min(0.9, element.position.y + deltaY))
      }
    })

    setDragStart({ x, y })
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  return (
    <div ref={containerRef} className="relative">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        className="w-full h-auto shadow-2xl rounded-lg cursor-pointer"
        style={{ 
          transform: `scale(${scale})`,
          transformOrigin: 'top left'
        }}
      />
    </div>
  )
}

export default CardCanvas

import React, { useEffect, useRef } from 'react'
import { CardData } from '../types/card'
import { CardStyleConfig } from '../utils/cardStyles'

interface StylePreviewProps {
  style: CardStyleConfig
  photo: string
  isSelected: boolean
  onClick: () => void
}

const StylePreview: React.FC<StylePreviewProps> = ({ style, photo, isSelected, onClick }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!photo) return

    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const width = 300
    const height = 200
    canvas.width = width
    canvas.height = height

    const img = new Image()
    img.crossOrigin = 'anonymous'
    img.onload = () => {
      ctx.clearRect(0, 0, width, height)

      const imgAspect = img.width / img.height
      const canvasAspect = width / height
      let drawWidth, drawHeight, offsetX, offsetY

      if (imgAspect > canvasAspect) {
        drawHeight = height
        drawWidth = height * imgAspect
        offsetX = (width - drawWidth) / 2
        offsetY = 0
      } else {
        drawWidth = width
        drawHeight = width / imgAspect
        offsetX = 0
        offsetY = (height - drawHeight) / 2
      }

      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight)

      if (style.overlayStyle === 'gradient') {
        const gradient = ctx.createLinearGradient(0, 0, 0, height)
        gradient.addColorStop(0, 'rgba(0,0,0,0.3)')
        gradient.addColorStop(1, 'rgba(0,0,0,0.6)')
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, width, height)
      } else if (style.overlayStyle === 'solid') {
        ctx.fillStyle = 'rgba(0,0,0,0.4)'
        ctx.fillRect(0, 0, width, height)
      }

      const textY = style.textPosition === 'top' ? height * 0.3 : height * 0.7
      ctx.fillStyle = '#ffffff'
      ctx.font = `bold 24px "${style.fontHead}"`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(style.name, width / 2, textY)

      if (style.decorations?.includes('line-top')) {
        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(width * 0.2, textY - 20)
        ctx.lineTo(width * 0.8, textY - 20)
        ctx.stroke()
      }

      if (style.decorations?.includes('line-bottom')) {
        ctx.strokeStyle = '#ffffff'
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(width * 0.2, textY + 20)
        ctx.lineTo(width * 0.8, textY + 20)
        ctx.stroke()
      }

      if (style.decorations?.includes('confetti')) {
        for (let i = 0; i < 15; i++) {
          const x = Math.random() * width
          const y = Math.random() * height
          const size = Math.random() * 4 + 2
          const colors = ['#ef4444', '#f59e0b', '#10b981', '#3b82f6', '#8b5cf6']
          ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)]
          ctx.fillRect(x, y, size, size)
        }
      }

      if (style.decorations?.includes('sparkles')) {
        for (let i = 0; i < 10; i++) {
          const x = Math.random() * width
          const y = Math.random() * height
          ctx.fillStyle = '#fbbf24'
          ctx.beginPath()
          ctx.arc(x, y, 2, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }
    img.src = photo
  }, [photo, style])

  return (
    <button
      onClick={onClick}
      className={`relative rounded-lg overflow-hidden transition-all ${
        isSelected
          ? 'ring-4 ring-purple-600 shadow-xl scale-105'
          : 'ring-2 ring-gray-200 hover:ring-gray-300 hover:scale-102'
      }`}
    >
      <canvas ref={canvasRef} className="w-full h-auto" />
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2">
        <p className="text-white text-xs font-semibold text-center">{style.name}</p>
      </div>
    </button>
  )
}

export default StylePreview

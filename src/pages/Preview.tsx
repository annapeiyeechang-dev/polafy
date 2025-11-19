import React, { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { CardData } from '../types/card'
import { loadCardData, saveCardData } from '../utils/storage'
import CardCanvas from '../components/CardCanvas'
import { Download, Edit, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react'
import { POLAROID_DIMENSIONS } from '../utils/cardDimensions'

const Preview: React.FC = () => {
  const navigate = useNavigate()
  const [cardData, setCardData] = useState<CardData>(loadCardData())
  const [selectedElement, setSelectedElement] = useState<keyof CardData['elements'] | null>(null)
  const [zoom, setZoom] = useState(0.5)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleElementUpdate = (
    elementKey: keyof CardData['elements'],
    updates: Partial<CardData['elements'][keyof CardData['elements']]>
  ) => {
    const updatedCardData = {
      ...cardData,
      elements: {
        ...cardData.elements,
        [elementKey]: {
          ...cardData.elements[elementKey],
          ...updates
        }
      }
    }
    setCardData(updatedCardData)
    saveCardData(updatedCardData)
  }

  const handleDownload = async () => {
    const canvas = document.createElement('canvas')
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const { width, height } = POLAROID_DIMENSIONS
    canvas.width = width
    canvas.height = height

    // Render card to canvas
    ctx.fillStyle = cardData.backgroundColor
    ctx.fillRect(0, 0, width, height)

    // Draw polaroid border
    const borderSize = 80
    ctx.fillStyle = '#ffffff'
    ctx.fillRect(0, 0, width, borderSize)
    ctx.fillRect(0, 0, borderSize, height)
    ctx.fillRect(width - borderSize, 0, borderSize, height)
    ctx.fillRect(0, height - borderSize * 2, width, borderSize * 2)

    // Draw text elements
    const drawText = (element: CardData['elements'][keyof CardData['elements']]) => {
      if (!element.content) return

      const x = element.position.x * width
      const y = element.position.y * height

      ctx.save()
      ctx.translate(x, y)
      ctx.rotate((element.position.rotation * Math.PI) / 180)
      ctx.scale(element.position.scale, element.position.scale)

      let fontStyle = ''
      if (element.style.italic) fontStyle += 'italic '
      if (element.style.bold) fontStyle += 'bold '
      
      ctx.font = `${fontStyle}${element.style.fontSize}px Arial, sans-serif`
      ctx.fillStyle = element.style.color
      ctx.textAlign = element.align

      const lines = element.content.split('\n')
      lines.forEach((line, i) => {
        if (cardData.handwritingMode) {
          const jitter = (Math.random() - 0.5) * 2
          ctx.fillText(line, jitter, i * element.style.fontSize * 1.2)
        } else {
          ctx.fillText(line, 0, i * element.style.fontSize * 1.2)
        }
      })

      ctx.restore()
    }

    const elementOrder: (keyof CardData['elements'])[] = ['recipientName', 'headline', 'subtext', 'senderName']
    elementOrder.forEach(key => drawText(cardData.elements[key]))

    if (cardData.dateStamp) {
      const date = new Date().toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric', 
        year: 'numeric' 
      })
      ctx.font = '20px Arial, sans-serif'
      ctx.fillStyle = '#999999'
      ctx.textAlign = 'center'
      ctx.fillText(date, width / 2, height - 40)
    }

    // Download
    canvas.toBlob((blob) => {
      if (!blob) return
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `snapcard-${Date.now()}.png`
      a.click()
      URL.revokeObjectURL(url)
    })
  }

  const handleRotate = () => {
    if (!selectedElement) return
    const element = cardData.elements[selectedElement]
    handleElementUpdate(selectedElement, {
      position: {
        ...element.position,
        rotation: (element.position.rotation + 15) % 360
      }
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">Preview & Edit</h1>
            <div className="flex gap-3">
              <button
                onClick={() => navigate('/create')}
                className="px-6 py-3 bg-white text-gray-700 rounded-xl hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Edit className="w-5 h-5" />
                Edit Details
              </button>
              <button
                onClick={handleDownload}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                Download PNG
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Canvas */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-gray-900">Your Card</h2>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setZoom(Math.max(0.3, zoom - 0.1))}
                      className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200"
                    >
                      <ZoomOut className="w-5 h-5" />
                    </button>
                    <span className="text-sm font-medium text-gray-600 min-w-[60px] text-center">
                      {Math.round(zoom * 100)}%
                    </span>
                    <button
                      onClick={() => setZoom(Math.min(1, zoom + 0.1))}
                      className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200"
                    >
                      <ZoomIn className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                <div className="overflow-auto max-h-[800px]">
                  <CardCanvas
                    cardData={cardData}
                    onElementSelect={setSelectedElement}
                    selectedElement={selectedElement}
                    onElementUpdate={handleElementUpdate}
                    scale={zoom}
                  />
                </div>

                <p className="text-sm text-gray-600 mt-4 text-center">
                  Click on text to select • Drag to move • Use controls to adjust
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="space-y-6">
              {selectedElement ? (
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">
                    Edit {selectedElement.replace(/([A-Z])/g, ' $1').trim()}
                  </h3>

                  <div className="space-y-4">
                    {/* Scale */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Size: {Math.round(cardData.elements[selectedElement].position.scale * 100)}%
                      </label>
                      <input
                        type="range"
                        min="0.5"
                        max="2"
                        step="0.1"
                        value={cardData.elements[selectedElement].position.scale}
                        onChange={(e) => handleElementUpdate(selectedElement, {
                          position: {
                            ...cardData.elements[selectedElement].position,
                            scale: parseFloat(e.target.value)
                          }
                        })}
                        className="w-full"
                      />
                    </div>

                    {/* Rotation */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Rotation: {cardData.elements[selectedElement].position.rotation}°
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="range"
                          min="0"
                          max="360"
                          step="15"
                          value={cardData.elements[selectedElement].position.rotation}
                          onChange={(e) => handleElementUpdate(selectedElement, {
                            position: {
                              ...cardData.elements[selectedElement].position,
                              rotation: parseInt(e.target.value)
                            }
                          })}
                          className="flex-1"
                        />
                        <button
                          onClick={handleRotate}
                          className="p-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200"
                        >
                          <RotateCcw className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Color */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Text Color
                      </label>
                      <input
                        type="color"
                        value={cardData.elements[selectedElement].style.color}
                        onChange={(e) => handleElementUpdate(selectedElement, {
                          style: {
                            ...cardData.elements[selectedElement].style,
                            color: e.target.value
                          }
                        })}
                        className="w-full h-12 rounded-lg cursor-pointer"
                      />
                    </div>

                    <button
                      onClick={() => setSelectedElement(null)}
                      className="w-full py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
                    >
                      Deselect
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl shadow-xl p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Instructions</h3>
                  <ul className="space-y-3 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold">1.</span>
                      <span>Click on any text element to select it</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold">2.</span>
                      <span>Drag selected text to reposition</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold">3.</span>
                      <span>Use controls to adjust size, rotation, and color</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-600 font-bold">4.</span>
                      <span>Download when you're happy with the result</span>
                    </li>
                  </ul>
                </div>
              )}

              {/* Card Info */}
              <div className="bg-white rounded-2xl shadow-xl p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Card Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Format:</span>
                    <span className="font-medium">Polaroid</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Size:</span>
                    <span className="font-medium">1500 × 1800px</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Style:</span>
                    <span className="font-medium">{cardData.style}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Occasion:</span>
                    <span className="font-medium">{cardData.occasion}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Preview

import React, { useRef, useState, useEffect } from 'react'
import { CardData } from '../types/card'
import { ChevronLeft, Upload, Download } from 'lucide-react'
import { useToast } from './Toast'
import { generateHeadlines } from '../utils/copyEngine'
import { getStyleConfig } from '../utils/cardStyles'
import { getAspectRatioLabel, calculateCardDimensions } from '../utils/cardDimensions'
import TextEditor from './TextEditor'
import AIHelper from './AIHelper'
import StyleSelector from './StyleSelector'
import InteractiveCanvas from './InteractiveCanvas'

interface Step2Props {
  cardData: CardData
  updateCardData: (updates: Partial<CardData>) => void
  onBack: () => void
  onPreview: () => void
  canProceed: boolean
}

const Step2: React.FC<Step2Props> = ({ cardData, updateCardData, onBack, onPreview, canProceed }) => {
  const { showToast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [headlineSuggestions, setHeadlineSuggestions] = useState<string[]>([])

  useEffect(() => {
    if (cardData.occasion && cardData.recipientType) {
      const suggestions = generateHeadlines(cardData.occasion, cardData.recipientType)
      setHeadlineSuggestions(suggestions)
      if (!cardData.headline) {
        updateCardData({ headline: suggestions[0] })
      }
    }
  }, [cardData.occasion, cardData.recipientType])

  useEffect(() => {
    if (cardData.style === 'Polaroid Classic') {
      updateCardData({
        layout: {
          ...cardData.layout,
          imageMode: 'border',
          textPosition: 'bottom'
        }
      })
      
      if (!cardData.caption) {
        const date = new Date()
        const occasion = cardData.occasion === 'Custom' ? cardData.customOccasion : cardData.occasion
        updateCardData({
          caption: `${occasion} — ${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`
        })
      }
    }
  }, [cardData.style])

  useEffect(() => {
    updateCardData({
      elements: {
        ...cardData.elements,
        recipientName: {
          ...cardData.elements.recipientName,
          content: cardData.recipientName ? `To: ${cardData.recipientName}` : ''
        },
        headline: {
          ...cardData.elements.headline,
          content: cardData.headline
        },
        subtext: {
          ...cardData.elements.subtext,
          content: cardData.subtext
        },
        senderName: {
          ...cardData.elements.senderName,
          content: cardData.senderName ? `From: ${cardData.senderName}` : ''
        }
      }
    })
  }, [cardData.recipientName, cardData.headline, cardData.subtext, cardData.senderName])

  const handleFileSelect = async (file: File) => {
    if (!file.type.match(/image\/(jpeg|jpg|png)/)) {
      showToast('Please upload a JPG or PNG image', 'error')
      return
    }

    if (file.size > 10 * 1024 * 1024) {
      showToast('Image must be less than 10MB', 'error')
      return
    }

    const reader = new FileReader()
    reader.onload = async (e) => {
      const img = new Image()
      img.onload = async () => {
        if (Math.min(img.width, img.height) < 1200) {
          showToast('Image must be at least 1200px on the shortest side', 'error')
          return
        }

        const src = e.target?.result as string
        updateCardData({
          photo: {
            src,
            width: img.width,
            height: img.height,
            crop: { x: 0, y: 0, scale: 1 }
          }
        })

        showToast('Photo uploaded successfully!', 'success')
      }
      img.src = e.target?.result as string
    }
    reader.readAsDataURL(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFileSelect(file)
  }

  const handleStyleChange = (styleName: string) => {
    const styleConfig = getStyleConfig(styleName)
    updateCardData({
      style: styleName,
      layout: {
        ...cardData.layout,
        textPosition: styleConfig.textPosition
      }
    })
  }

  const dimensions = calculateCardDimensions(cardData)

  return (
    <div className="grid lg:grid-cols-2 gap-8">
      {/* Left Panel - Interactive Preview */}
      <div className="order-2 lg:order-1">
        <div className="sticky top-24 space-y-4">
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold">Interactive Preview</h3>
              <p className="text-sm text-gray-600">Click and drag elements to move them</p>
            </div>
            
            {cardData.photo.src ? (
              <InteractiveCanvas
                cardData={cardData}
                updateCardData={updateCardData}
                width={dimensions.width}
                height={dimensions.height}
              />
            ) : (
              <div className="flex items-center justify-center h-96 bg-gray-50 rounded-lg">
                <p className="text-gray-400">Upload a photo to see preview</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Right Panel - Editor */}
      <div className="order-1 lg:order-2 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Design Your Card</h2>
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
          >
            <ChevronLeft className="w-5 h-5" />
            Back
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Photo Upload <span className="text-red-500">*</span>
            </label>
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
                isDragging ? 'border-purple-600 bg-purple-50' : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              {cardData.photo.src ? (
                <div className="space-y-2">
                  <img src={cardData.photo.src} alt="Preview" className="max-h-32 mx-auto rounded-lg" />
                  <p className="text-sm text-gray-600">Click to change photo</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload className="w-12 h-12 mx-auto text-gray-400" />
                  <p className="text-gray-600">Drag and drop or click to upload</p>
                  <p className="text-xs text-gray-500">JPG or PNG, max 10MB, min 1200px</p>
                </div>
              )}
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              className="hidden"
            />
          </div>

          {cardData.photo.src && (
            <>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Card Size</label>
                <div className="grid grid-cols-2 gap-2">
                  {(['original', '1:1', '4:5', '16:9', '9:16'] as const).map(ratio => (
                    <button
                      key={ratio}
                      onClick={() => updateCardData({ aspectRatio: ratio })}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                        cardData.aspectRatio === ratio
                          ? 'bg-purple-600 text-white'
                          : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                      }`}
                    >
                      {getAspectRatioLabel(ratio)}
                    </button>
                  ))}
                </div>
              </div>

              <StyleSelector
                selectedStyle={cardData.style}
                photo={cardData.photo.src}
                onStyleChange={handleStyleChange}
              />

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Recipient Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={cardData.recipientName}
                  onChange={(e) => updateCardData({ recipientName: e.target.value })}
                  placeholder="Enter recipient's name"
                  maxLength={40}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-600 focus:outline-none mb-3"
                />
                <TextEditor
                  value={cardData.recipientName}
                  style={cardData.elements.recipientName.style}
                  onChange={(recipientName) => updateCardData({ recipientName })}
                  onStyleChange={(style) => updateCardData({
                    elements: {
                      ...cardData.elements,
                      recipientName: { ...cardData.elements.recipientName, style }
                    }
                  })}
                  placeholder="Style recipient name"
                  compact={true}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Headline</label>
                {headlineSuggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3">
                    {headlineSuggestions.map((suggestion, idx) => (
                      <button
                        key={idx}
                        onClick={() => updateCardData({ headline: suggestion })}
                        className="px-3 py-1 text-xs bg-purple-50 text-purple-700 rounded-full hover:bg-purple-100 transition-colors"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
                <TextEditor
                  value={cardData.headline}
                  style={cardData.headlineStyle}
                  onChange={(headline) => updateCardData({ headline })}
                  onStyleChange={(headlineStyle) => updateCardData({ headlineStyle })}
                  placeholder="Enter headline"
                  showHandwriting={true}
                  handwritingMode={cardData.handwritingMode}
                  onHandwritingChange={(handwritingMode) => updateCardData({ handwritingMode })}
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Subtext (Optional)</label>
                <AIHelper
                  occasion={cardData.occasion}
                  recipientType={cardData.recipientType}
                  recipientName={cardData.recipientName}
                  senderName={cardData.senderName}
                  onSelect={(subtext) => updateCardData({ subtext })}
                />
                <div className="mt-3">
                  <TextEditor
                    value={cardData.subtext}
                    style={cardData.subtextStyle}
                    onChange={(subtext) => updateCardData({ subtext })}
                    onStyleChange={(subtextStyle) => updateCardData({ subtextStyle })}
                    placeholder="Enter additional message"
                    multiline={true}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Sender Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={cardData.senderName}
                  onChange={(e) => updateCardData({ senderName: e.target.value })}
                  placeholder="Enter your name"
                  maxLength={40}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-600 focus:outline-none mb-3"
                />
                <TextEditor
                  value={cardData.senderName}
                  style={cardData.elements.senderName.style}
                  onChange={(senderName) => updateCardData({ senderName })}
                  onStyleChange={(style) => updateCardData({
                    elements: {
                      ...cardData.elements,
                      senderName: { ...cardData.elements.senderName, style }
                    }
                  })}
                  placeholder="Style sender name"
                  compact={true}
                />
              </div>

              {cardData.style === 'Polaroid Classic' && (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Caption</label>
                  <input
                    type="text"
                    value={cardData.caption}
                    onChange={(e) => updateCardData({ caption: e.target.value })}
                    placeholder="Enter caption"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-600 focus:outline-none"
                  />
                  <div className="flex items-center gap-4 mt-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={cardData.dateStamp}
                        onChange={(e) => updateCardData({ dateStamp: e.target.checked })}
                        className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                      />
                      <span className="text-sm font-medium text-gray-700">Date Stamp</span>
                    </label>
                    <select
                      value={cardData.captionAlign}
                      onChange={(e) => updateCardData({ captionAlign: e.target.value as 'center' | 'left' })}
                      className="px-3 py-1 border-2 border-gray-200 rounded-lg text-sm focus:border-purple-600 focus:outline-none"
                    >
                      <option value="center">Center</option>
                      <option value="left">Left</option>
                    </select>
                  </div>
                </div>
              )}

              <div>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={cardData.termsAccepted}
                    onChange={(e) => updateCardData({ termsAccepted: e.target.checked })}
                    className="w-5 h-5 text-purple-600 rounded focus:ring-purple-500 mt-0.5"
                  />
                  <span className="text-sm text-gray-700">
                    I confirm I have rights to use the uploaded image <span className="text-red-500">*</span>
                  </span>
                </label>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Step2

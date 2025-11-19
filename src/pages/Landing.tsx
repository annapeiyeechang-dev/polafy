import React, { useState, useEffect } from 'react'
import { CardData } from '../types/card'
import { saveCardData, loadCardData } from '../utils/storage'
import StyleSelector from '../components/StyleSelector'
import RichTextEditor from '../components/RichTextEditor'
import PhotoUpload from '../components/PhotoUpload'
import InteractiveCanvas from '../components/InteractiveCanvas'
import FrameLayoutSelector from '../components/FrameLayoutSelector'
import { applyStyleToCard } from '../utils/cardStyles'
import { Calendar } from 'lucide-react'

const Landing: React.FC = () => {
  const [cardData, setCardData] = useState<CardData>(loadCardData())
  const [aiSuggestions, setAiSuggestions] = useState<string[]>([])

  useEffect(() => {
    saveCardData(cardData)
  }, [cardData])

  const updateCardData = (updates: Partial<CardData>) => {
    setCardData(prev => ({ ...prev, ...updates }))
  }

  const handleStyleChange = (styleName: string) => {
    const updatedCard = applyStyleToCard(cardData, styleName)
    setCardData(updatedCard)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-coral-50 via-amber-50 to-blue-50">
      {/* Hero Banner */}
      <div className="relative w-full h-64 md:h-80 overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img 
            src="https://cdn.chatandbuild.com/users/6905e4053d8f8cde136d9f5d/crop-hands-holding-nice-1762098360638-75156384-1762098360637-344328424.jpg"
            alt="Hands holding polaroid"
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-br from-coral-600/80 via-amber-500/70 to-blue-600/80" />
        </div>

        {/* Floating Polaroid Cards Overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="grid grid-cols-6 md:grid-cols-8 gap-4 p-8 transform rotate-3">
            {[...Array(48)].map((_, i) => (
              <div
                key={i}
                className="aspect-[3/4] bg-white rounded-sm shadow-lg transform hover:scale-110 transition-transform"
                style={{
                  transform: `rotate(${Math.random() * 10 - 5}deg)`,
                  opacity: Math.random() * 0.5 + 0.3
                }}
              />
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
            Turn moments into modern Polaroids
          </h2>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl drop-shadow-md">
            Upload your photo, add a message, and create beautiful Polaroid-style memories
          </p>
        </div>

        {/* Decorative Polaroid Frames */}
        <div className="absolute top-10 left-10 w-32 h-40 bg-white/10 backdrop-blur-sm rounded-lg transform -rotate-12 hidden md:block" />
        <div className="absolute bottom-10 right-10 w-40 h-32 bg-white/10 backdrop-blur-sm rounded-lg transform rotate-6 hidden md:block" />
        <div className="absolute top-1/2 left-1/4 w-24 h-32 bg-white/10 backdrop-blur-sm rounded-lg transform -rotate-6 hidden lg:block" />
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8">
              <h2 className="text-2xl font-bold text-gray-900">Create Your Polaroid</h2>

              {/* Frame Layout */}
              <FrameLayoutSelector
                selectedLayout={cardData.frameLayout}
                onLayoutChange={(layout) => updateCardData({ frameLayout: layout })}
              />

              {/* Photo Upload with AI Analysis */}
              <PhotoUpload
                photoSrc={cardData.photo.src}
                onPhotoChange={(src) => updateCardData({ 
                  photo: { ...cardData.photo, src } 
                })}
                onAISuggestions={setAiSuggestions}
              />

              {/* Message with AI Suggestions */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Message (Optional)
                </label>
                <RichTextEditor
                  value={cardData.message}
                  onChange={(value) => updateCardData({ message: value })}
                  placeholder="e.g., Best day ever!"
                  maxLength={100}
                  showAI={true}
                  aiSuggestions={aiSuggestions}
                  onAISuggestionsChange={setAiSuggestions}
                />
              </div>

              {/* Caption */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Additional Message (Optional)
                </label>
                <input
                  type="text"
                  value={cardData.caption}
                  onChange={(e) => updateCardData({ caption: e.target.value })}
                  placeholder="e.g., Summer 2024"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-coral-500 focus:outline-none font-handwriting"
                  style={{ fontFamily: "'Caveat', cursive" }}
                  maxLength={50}
                />
                <p className="text-xs text-gray-500 mt-2">
                  {cardData.caption.length}/50 characters
                </p>
              </div>

              {/* Timestamp */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="block text-sm font-semibold text-gray-700">
                    Add Timestamp
                  </label>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={cardData.showTimestamp}
                      onChange={(e) => updateCardData({ showTimestamp: e.target.checked })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-coral-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-coral-500"></div>
                  </label>
                </div>

                {cardData.showTimestamp && (
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      value={cardData.timestamp}
                      onChange={(e) => updateCardData({ timestamp: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:border-coral-500 focus:outline-none"
                    />
                  </div>
                )}
              </div>

              {/* Style Selector */}
              <StyleSelector
                selectedStyle={cardData.style}
                onStyleChange={handleStyleChange}
              />
            </div>

            {/* Right Column - Live Preview */}
            <div className="lg:sticky lg:top-8 h-fit">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Live Preview</h2>
                <InteractiveCanvas
                  cardData={{
                    ...cardData,
                    elements: {
                      message: {
                        ...cardData.elements.message,
                        content: cardData.message
                      },
                      caption: {
                        ...cardData.elements.caption,
                        content: cardData.caption
                      },
                      timestamp: {
                        ...cardData.elements.timestamp,
                        content: cardData.showTimestamp ? formatDate(cardData.timestamp) : ''
                      }
                    }
                  }}
                  updateCardData={updateCardData}
                  width={600}
                  height={720}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Landing

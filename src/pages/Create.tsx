import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { CardData } from '../types/card'
import { saveCardData, loadCardData } from '../utils/storage'
import { ChevronLeft } from 'lucide-react'
import StyleSelector from '../components/StyleSelector'
import RichTextEditor from '../components/RichTextEditor'
import PhotoUpload from '../components/PhotoUpload'
import InteractiveCanvas from '../components/InteractiveCanvas'
import FrameLayoutSelector from '../components/FrameLayoutSelector'
import { applyStyleToCard } from '../utils/cardStyles'

const occasions = [
  'Birthday', 'Anniversary', 'Wedding', 'Graduation',
  'Thank You', 'Congratulations', 'Get Well Soon', 'Sympathy',
  'Holiday', 'Just Because', 'Custom'
]

const recipientTypes = [
  'Friend', 'Family', 'Partner', 'Colleague',
  'Teacher', 'Boss', 'Client', 'Other'
]

const Create: React.FC = () => {
  const navigate = useNavigate()
  const [cardData, setCardData] = useState<CardData>(loadCardData())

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold text-gray-900">Create Your Polaroid</h1>
              <button
                onClick={() => navigate('/')}
                className="text-gray-600 hover:text-gray-900"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Form */}
            <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8">
              {/* Recipient Type */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Who is this card for?
                </label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {recipientTypes.map(type => (
                    <button
                      key={type}
                      onClick={() => updateCardData({ recipientType: type })}
                      className={`p-4 rounded-xl text-center transition-all ${
                        cardData.recipientType === type
                          ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg scale-105'
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      <div className="font-medium">{type}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Occasion */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  What's the occasion?
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {occasions.map(occasion => (
                    <button
                      key={occasion}
                      onClick={() => updateCardData({ occasion })}
                      className={`p-4 rounded-xl text-center transition-all ${
                        cardData.occasion === occasion
                          ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-lg scale-105'
                          : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                      }`}
                    >
                      <div className="font-medium">{occasion}</div>
                    </button>
                  ))}
                </div>
                
                {cardData.occasion === 'Custom' && (
                  <input
                    type="text"
                    value={cardData.customOccasion}
                    onChange={(e) => updateCardData({ customOccasion: e.target.value })}
                    placeholder="Enter custom occasion"
                    className="mt-3 w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none font-handwriting"
                    style={{ fontFamily: "'Caveat', cursive" }}
                    maxLength={50}
                  />
                )}
              </div>

              {/* Frame Layout */}
              <FrameLayoutSelector
                selectedLayout={cardData.frameLayout}
                onLayoutChange={(layout) => updateCardData({ frameLayout: layout })}
              />

              {/* Photo Upload */}
              <PhotoUpload
                photoSrc={cardData.photo.src}
                onPhotoChange={(src) => updateCardData({ 
                  photo: { ...cardData.photo, src } 
                })}
              />

              {/* Recipient Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Recipient Name
                </label>
                <input
                  type="text"
                  value={cardData.recipientName}
                  onChange={(e) => updateCardData({ recipientName: e.target.value })}
                  placeholder="e.g., Sarah"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none font-handwriting"
                  style={{ fontFamily: "'Caveat', cursive" }}
                  maxLength={40}
                />
                <p className="text-xs text-gray-500 mt-2">
                  {cardData.recipientName.length}/40 characters
                </p>
              </div>

              {/* Headline */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Main Message
                </label>
                <RichTextEditor
                  value={cardData.headline}
                  onChange={(value) => updateCardData({ headline: value })}
                  placeholder="e.g., Happy Birthday!"
                  maxLength={100}
                  showAI={true}
                  occasion={cardData.occasion}
                  recipientType={cardData.recipientType}
                  recipientName={cardData.recipientName}
                  senderName={cardData.senderName}
                  photoSrc={cardData.photo.src}
                />
              </div>

              {/* Subtext */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Additional Message (Optional)
                </label>
                <RichTextEditor
                  value={cardData.subtext}
                  onChange={(value) => updateCardData({ subtext: value })}
                  placeholder="e.g., Wishing you all the best on your special day"
                  maxLength={200}
                  showAI={true}
                  occasion={cardData.occasion}
                  recipientType={cardData.recipientType}
                  recipientName={cardData.recipientName}
                  senderName={cardData.senderName}
                  photoSrc={cardData.photo.src}
                />
              </div>

              {/* Sender Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  From
                </label>
                <input
                  type="text"
                  value={cardData.senderName}
                  onChange={(e) => updateCardData({ senderName: e.target.value })}
                  placeholder="e.g., John"
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none font-handwriting"
                  style={{ fontFamily: "'Caveat', cursive" }}
                  maxLength={40}
                />
                <p className="text-xs text-gray-500 mt-2">
                  {cardData.senderName.length}/40 characters
                </p>
              </div>

              {/* Style Selector */}
              <StyleSelector
                selectedStyle={cardData.style}
                onStyleChange={handleStyleChange}
              />

              {/* Terms */}
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl">
                <input
                  type="checkbox"
                  id="terms"
                  checked={cardData.termsAccepted}
                  onChange={(e) => updateCardData({ termsAccepted: e.target.checked })}
                  className="mt-1 w-5 h-5 text-purple-600 rounded focus:ring-purple-500"
                />
                <label htmlFor="terms" className="text-sm text-gray-700">
                  I agree to the terms of service and privacy policy. This card is for personal use only.
                </label>
              </div>
            </div>

            {/* Right Column - Live Preview */}
            <div className="lg:sticky lg:top-8 h-fit">
              <div className="bg-white rounded-2xl shadow-xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Live Preview</h2>
                <InteractiveCanvas
                  cardData={{
                    ...cardData,
                    elements: {
                      recipientName: {
                        ...cardData.elements.recipientName,
                        content: cardData.recipientName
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
                        content: cardData.senderName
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

export default Create

import React from 'react'
import { CardData } from '../types/card'
import { ChevronRight } from 'lucide-react'

interface Step1Props {
  cardData: CardData
  updateCardData: (updates: Partial<CardData>) => void
  onNext: () => void
  canProceed: boolean
}

const Step1: React.FC<Step1Props> = ({ cardData, updateCardData, onNext, canProceed }) => {
  const recipientTypes = ['Parents', 'Siblings', 'Friends', 'Colleague', 'Boss', 'Customer', 'Lover', 'Teacher', 'Others']
  const occasions = ['Birthday', 'Anniversary', 'Congratulations', 'Thank You', 'Get Well', 'Farewell', 'New Baby', 'Festive', 'Custom']

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-6">Occasion & Recipient</h2>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Recipient Type <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3">
          {recipientTypes.map(type => (
            <button
              key={type}
              onClick={() => updateCardData({ recipientType: type })}
              className={`px-4 py-3 rounded-lg border-2 transition-all ${
                cardData.recipientType === type
                  ? 'border-purple-600 bg-purple-50 text-purple-900 font-semibold'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Occasion <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-3 gap-3">
          {occasions.map(occasion => (
            <button
              key={occasion}
              onClick={() => updateCardData({ occasion })}
              className={`px-4 py-3 rounded-lg border-2 transition-all ${
                cardData.occasion === occasion
                  ? 'border-purple-600 bg-purple-50 text-purple-900 font-semibold'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              {occasion}
            </button>
          ))}
        </div>
      </div>

      {cardData.occasion === 'Custom' && (
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Custom Occasion <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={cardData.customOccasion}
            onChange={(e) => updateCardData({ customOccasion: e.target.value })}
            placeholder="Enter custom occasion"
            className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-600 focus:outline-none"
          />
        </div>
      )}

      <div className="pt-4">
        <button
          onClick={onNext}
          disabled={!canProceed}
          className={`w-full flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-semibold transition-all ${
            canProceed
              ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  )
}

export default Step1

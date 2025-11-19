import React, { useState } from 'react'
import { Sparkles, Loader } from 'lucide-react'
import { generateSubtextSuggestions } from '../utils/aiHelper'

interface AIHelperProps {
  occasion: string
  recipientType: string
  recipientName: string
  senderName: string
  onSelect: (text: string) => void
  photoSrc?: string
}

const AIHelper: React.FC<AIHelperProps> = ({
  occasion,
  recipientType,
  recipientName,
  senderName,
  onSelect,
  photoSrc
}) => {
  const [suggestions, setSuggestions] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [generationCount, setGenerationCount] = useState(0)

  const handleGenerate = async () => {
    setLoading(true)
    setShowSuggestions(true)
    
    try {
      const results = await generateSubtextSuggestions(
        occasion,
        recipientType,
        recipientName,
        senderName,
        photoSrc,
        generationCount
      )
      setSuggestions(results)
      setGenerationCount(prev => prev + 1)
    } catch (error) {
      console.error('Failed to generate suggestions:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-3">
      <button
        onClick={handleGenerate}
        disabled={loading}
        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-lg transition-all disabled:opacity-50"
      >
        {loading ? (
          <>
            <Loader className="w-4 h-4 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Sparkles className="w-4 h-4" />
            {generationCount === 0 ? 'Help me write' : 'Generate more ideas'}
          </>
        )}
      </button>

      {showSuggestions && suggestions.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-semibold text-gray-700">
            AI Suggestions {generationCount > 1 && `(Set ${generationCount})`}:
          </p>
          {suggestions.map((suggestion, idx) => (
            <button
              key={`${generationCount}-${idx}`}
              onClick={() => {
                onSelect(suggestion)
                setShowSuggestions(false)
              }}
              className="w-full text-left p-3 bg-purple-50 hover:bg-purple-100 rounded-lg text-sm text-gray-700 transition-colors border border-purple-200"
            >
              {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

export default AIHelper

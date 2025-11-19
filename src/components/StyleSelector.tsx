import React, { useState } from 'react'
import { styleCategories, getStylesByCategory } from '../utils/cardStyles'

interface StyleSelectorProps {
  selectedStyle: string
  onStyleChange: (styleName: string) => void
}

const StyleSelector: React.FC<StyleSelectorProps> = ({ selectedStyle, onStyleChange }) => {
  const [selectedCategory, setSelectedCategory] = useState('minimal')
  const styles = getStylesByCategory(selectedCategory)

  return (
    <div className="space-y-6">
      {/* Category Selection */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Card Style Category
        </label>
        <div className="grid grid-cols-3 gap-3">
          {styleCategories.map(category => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`p-4 rounded-xl text-left transition-all ${
                selectedCategory === category.id
                  ? `bg-gradient-to-br ${category.color} text-white shadow-lg scale-105`
                  : 'bg-white border-2 border-gray-200 hover:border-gray-300 hover:shadow-md'
              }`}
            >
              <div className="text-2xl mb-2">{category.icon}</div>
              <div className={`text-sm font-bold mb-1 ${
                selectedCategory === category.id ? 'text-white' : 'text-gray-900'
              }`}>
                {category.name}
              </div>
              <div className={`text-xs ${
                selectedCategory === category.id ? 'text-white/90' : 'text-gray-600'
              }`}>
                {category.description}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Simplified Sub-Style Selection */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-3">
          Choose Style ({styles.length} options)
        </label>
        <div className="grid grid-cols-1 gap-3">
          {styles.map(style => {
            const isGradient = style.backgroundColor.startsWith('linear-gradient')
            
            return (
              <button
                key={style.name}
                onClick={() => onStyleChange(style.name)}
                className={`p-6 rounded-xl text-center transition-all ${
                  selectedStyle === style.name
                    ? 'ring-4 ring-coral-500 shadow-xl scale-[1.02]'
                    : 'border-2 border-gray-200 hover:border-coral-300 hover:shadow-md'
                }`}
                style={{
                  background: isGradient ? style.backgroundColor : style.backgroundColor
                }}
              >
                {/* Style Name in Actual Font */}
                <div 
                  className="text-2xl font-bold mb-2"
                  style={{ 
                    color: style.textColor,
                    fontFamily: style.fontHead
                  }}
                >
                  {style.name}
                </div>

                {/* Description */}
                <div 
                  className="text-sm opacity-80"
                  style={{ color: style.textColor }}
                >
                  {style.description}
                </div>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default StyleSelector

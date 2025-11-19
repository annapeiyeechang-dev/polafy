import React from 'react'
import { FrameLayout } from '../types/card'
import { frameLayouts } from '../utils/frameLayouts'

interface FrameLayoutSelectorProps {
  selectedLayout: FrameLayout
  onLayoutChange: (layout: FrameLayout) => void
}

const FrameLayoutSelector: React.FC<FrameLayoutSelectorProps> = ({
  selectedLayout,
  onLayoutChange
}) => {
  return (
    <div>
      <label className="block text-sm font-semibold text-gray-700 mb-3">
        Frame Layout
      </label>
      <div className="grid grid-cols-3 gap-3">
        {frameLayouts.map(layout => (
          <button
            key={layout.id}
            onClick={() => onLayoutChange(layout.id)}
            className={`p-4 rounded-xl text-center transition-all ${
              selectedLayout === layout.id
                ? 'bg-gradient-to-br from-coral-500 to-amber-500 text-white shadow-lg scale-105'
                : 'bg-white border-2 border-gray-200 hover:border-coral-300 hover:shadow-md'
            }`}
          >
            <div className="mb-2 flex items-center justify-center">
              <div
                className={`${
                  selectedLayout === layout.id ? 'bg-white/30' : 'bg-gray-300'
                }`}
                style={{
                  width: layout.id === 'classic' ? '30px' : layout.id === 'square' ? '40px' : '50px',
                  height: layout.id === 'classic' ? '40px' : layout.id === 'square' ? '40px' : '30px',
                  borderRadius: '2px'
                }}
              />
            </div>
            <div className={`text-sm font-bold mb-1 ${
              selectedLayout === layout.id ? 'text-white' : 'text-gray-900'
            }`}>
              {layout.name}
            </div>
            <div className={`text-xs ${
              selectedLayout === layout.id ? 'text-white/90' : 'text-gray-600'
            }`}>
              {layout.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

export default FrameLayoutSelector

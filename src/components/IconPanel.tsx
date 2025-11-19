import React, { useState } from 'react'
import { iconCategories } from '../utils/icons'
import { Plus } from 'lucide-react'

interface IconPanelProps {
  onAddIcon: (iconSvg: string) => void
}

const IconPanel: React.FC<IconPanelProps> = ({ onAddIcon }) => {
  const [activeCategory, setActiveCategory] = useState(0)

  return (
    <div className="bg-white rounded-xl border-2 border-gray-200 p-4">
      <h3 className="text-sm font-bold text-gray-900 mb-3">Add Icons</h3>
      
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {iconCategories.map((category, idx) => (
          <button
            key={category.name}
            onClick={() => setActiveCategory(idx)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
              activeCategory === idx
                ? 'bg-purple-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
        {iconCategories[activeCategory].icons.map((icon) => (
          <button
            key={icon.id}
            onClick={() => onAddIcon(icon.svg)}
            className="aspect-square p-3 rounded-lg border-2 border-gray-200 hover:border-purple-600 hover:bg-purple-50 transition-all group"
            title={icon.name}
          >
            <div 
              className="w-full h-full text-gray-700 group-hover:text-purple-600 transition-colors"
              dangerouslySetInnerHTML={{ __html: icon.svg }}
            />
          </button>
        ))}
      </div>
    </div>
  )
}

export default IconPanel

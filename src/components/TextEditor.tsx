import React, { useState } from 'react'
import { Bold, Italic, Underline, Type, Palette } from 'lucide-react'
import { TextStyle } from '../types/card'

interface TextEditorProps {
  value: string
  style: TextStyle
  onChange: (value: string) => void
  onStyleChange: (style: TextStyle) => void
  placeholder: string
  showHandwriting?: boolean
  handwritingMode?: boolean
  onHandwritingChange?: (enabled: boolean) => void
  multiline?: boolean
  compact?: boolean
}

const TextEditor: React.FC<TextEditorProps> = ({
  value,
  style,
  onChange,
  onStyleChange,
  placeholder,
  showHandwriting = false,
  handwritingMode = false,
  onHandwritingChange,
  multiline = false,
  compact = false
}) => {
  const [showColorPicker, setShowColorPicker] = useState(false)

  const colors = [
    '#ffffff', '#000000', '#ef4444', '#f59e0b', '#10b981', 
    '#3b82f6', '#8b5cf6', '#ec4899', '#6b7280'
  ]

  const fontSizes = compact ? [16, 20, 24, 28] : [24, 32, 48, 64, 72, 96]

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => onStyleChange({ ...style, bold: !style.bold })}
            className={`p-2 rounded transition-colors ${
              style.bold ? 'bg-purple-600 text-white' : 'hover:bg-gray-200'
            }`}
            title="Bold"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            onClick={() => onStyleChange({ ...style, italic: !style.italic })}
            className={`p-2 rounded transition-colors ${
              style.italic ? 'bg-purple-600 text-white' : 'hover:bg-gray-200'
            }`}
            title="Italic"
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            onClick={() => onStyleChange({ ...style, underline: !style.underline })}
            className={`p-2 rounded transition-colors ${
              style.underline ? 'bg-purple-600 text-white' : 'hover:bg-gray-200'
            }`}
            title="Underline"
          >
            <Underline className="w-4 h-4" />
          </button>
        </div>

        <div className="relative">
          <select
            value={style.fontSize}
            onChange={(e) => onStyleChange({ ...style, fontSize: Number(e.target.value) })}
            className="pl-8 pr-3 py-2 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-600"
          >
            {fontSizes.map(size => (
              <option key={size} value={size}>{size}px</option>
            ))}
          </select>
          <Type className="w-4 h-4 absolute left-2 top-1/2 -translate-y-1/2 text-gray-500" />
        </div>

        <div className="relative">
          <button
            onClick={() => setShowColorPicker(!showColorPicker)}
            className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <Palette className="w-4 h-4" />
            <div
              className="w-6 h-6 rounded border-2 border-white shadow-sm"
              style={{ backgroundColor: style.color }}
            />
          </button>
          {showColorPicker && (
            <div className="absolute top-full mt-2 left-0 bg-white rounded-lg shadow-xl p-3 z-10 border border-gray-200">
              <div className="grid grid-cols-3 gap-2">
                {colors.map(color => (
                  <button
                    key={color}
                    onClick={() => {
                      onStyleChange({ ...style, color })
                      setShowColorPicker(false)
                    }}
                    className="w-8 h-8 rounded border-2 border-gray-200 hover:scale-110 transition-transform"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {showHandwriting && onHandwritingChange && (
          <label className="flex items-center gap-2 px-3 py-2 bg-gray-100 rounded-lg cursor-pointer hover:bg-gray-200 transition-colors">
            <input
              type="checkbox"
              checked={handwritingMode}
              onChange={(e) => onHandwritingChange(e.target.checked)}
              className="w-4 h-4 text-purple-600 rounded focus:ring-purple-500"
            />
            <span className="text-sm font-medium">Handwriting</span>
          </label>
        )}
      </div>

      {!compact && (multiline ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-600 focus:outline-none resize-none"
          style={{
            fontWeight: style.bold ? 'bold' : 'normal',
            fontStyle: style.italic ? 'italic' : 'normal',
            textDecoration: style.underline ? 'underline' : 'none',
            fontSize: `${style.fontSize / 3}px`
          }}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-purple-600 focus:outline-none"
          style={{
            fontWeight: style.bold ? 'bold' : 'normal',
            fontStyle: style.italic ? 'italic' : 'normal',
            textDecoration: style.underline ? 'underline' : 'none',
            fontSize: `${style.fontSize / 3}px`
          }}
        />
      ))}
    </div>
  )
}

export default TextEditor

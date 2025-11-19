import React from 'react'
import AIHelper from './AIHelper'

interface RichTextEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  maxLength?: number
  showAI?: boolean
  occasion?: string
  recipientType?: string
  recipientName?: string
  senderName?: string
  photoSrc?: string
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  value,
  onChange,
  placeholder = 'Type your message...',
  maxLength = 200,
  showAI = false,
  occasion = '',
  recipientType = '',
  recipientName = '',
  senderName = '',
  photoSrc
}) => {
  return (
    <div className="space-y-3">
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none font-handwriting resize-none"
        style={{ fontFamily: "'Caveat', cursive" }}
        rows={3}
      />
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-500">
          {value.length}/{maxLength} characters
        </p>
      </div>

      {showAI && (
        <AIHelper
          occasion={occasion}
          recipientType={recipientType}
          recipientName={recipientName}
          senderName={senderName}
          photoSrc={photoSrc}
          onSelect={onChange}
        />
      )}
    </div>
  )
}

export default RichTextEditor

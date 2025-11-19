import React, { useRef, useState } from 'react'
import { Upload, X, Sparkles } from 'lucide-react'
import { analyzePhotoAndGenerateSuggestions } from '../utils/aiHelper'
import { useToast } from './Toast'

interface PhotoUploadProps {
  photoSrc: string
  onPhotoChange: (src: string) => void
  onAISuggestions?: (suggestions: string[]) => void
}

const PhotoUpload: React.FC<PhotoUploadProps> = ({ 
  photoSrc, 
  onPhotoChange,
  onAISuggestions 
}) => {
  const { showToast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => {
        const base64 = reader.result as string
        // Remove data URL prefix to get pure base64
        const base64Data = base64.split(',')[1]
        resolve(base64Data)
      }
      reader.onerror = reject
      reader.readAsDataURL(file)
    })
  }

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      showToast('Please upload an image file', 'error')
      return
    }

    try {
      const reader = new FileReader()
      reader.onload = async (e) => {
        const dataUrl = e.target?.result as string
        onPhotoChange(dataUrl)
        showToast('Photo uploaded successfully!', 'success')

        // Auto-trigger AI analysis if callback provided
        if (onAISuggestions) {
          setIsAnalyzing(true)
          showToast('Analyzing photo for message suggestions...', 'info')
          
          try {
            const base64Data = await convertToBase64(file)
            const suggestions = await analyzePhotoAndGenerateSuggestions(base64Data)
            
            if (suggestions.length > 0) {
              onAISuggestions(suggestions)
              showToast('AI suggestions ready!', 'success')
            } else {
              showToast('Could not generate suggestions', 'error')
            }
          } catch (error) {
            console.error('AI analysis error:', error)
            showToast('AI analysis failed, using fallback suggestions', 'error')
            onAISuggestions([
              'Making memories together',
              'This moment right here',
              'Best day ever!'
            ])
          } finally {
            setIsAnalyzing(false)
          }
        }
      }
      reader.readAsDataURL(file)
    } catch (error) {
      showToast('Failed to upload photo', 'error')
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
  }

  const handleRemove = () => {
    onPhotoChange('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="space-y-3">
      {photoSrc ? (
        <div className="relative group">
          <img
            src={photoSrc}
            alt="Uploaded"
            className="w-full h-64 object-cover rounded-xl"
          />
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <X className="w-4 h-4" />
          </button>
          {isAnalyzing && (
            <div className="absolute inset-0 bg-black bg-opacity-50 rounded-xl flex items-center justify-center">
              <div className="flex items-center gap-2 text-white">
                <Sparkles className="w-5 h-5 animate-pulse" />
                <span className="font-medium">Analyzing photo...</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <div
          onClick={handleClick}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
            isDragging
              ? 'border-coral-500 bg-coral-50'
              : 'border-gray-300 hover:border-coral-400 hover:bg-gray-50'
          }`}
        >
          <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <p className="text-lg font-medium text-gray-700 mb-2">
            Upload your photo
          </p>
          <p className="text-sm text-gray-500">
            Drag and drop or click to browse
          </p>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
          />
        </div>
      )}
    </div>
  )
}

export default PhotoUpload

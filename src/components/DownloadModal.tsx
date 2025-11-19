import React, { useState } from 'react'
import { X, Download, Sparkles, Check } from 'lucide-react'
import { getCredits } from '../utils/credits'
import CreditPurchaseModal from './CreditPurchaseModal'

interface DownloadModalProps {
  onClose: () => void
  onDownloadFree: () => void
  onDownloadPremium: () => void
}

const DownloadModal: React.FC<DownloadModalProps> = ({
  onClose,
  onDownloadFree,
  onDownloadPremium
}) => {
  const [showCreditPurchase, setShowCreditPurchase] = useState(false)
  const credits = getCredits()

  const handlePremiumDownload = () => {
    if (credits > 0) {
      onDownloadPremium()
    } else {
      setShowCreditPurchase(true)
    }
  }

  if (showCreditPurchase) {
    return (
      <CreditPurchaseModal
        onClose={() => setShowCreditPurchase(false)}
        onPurchaseComplete={() => {
          setShowCreditPurchase(false)
          // User can now try premium download again
        }}
      />
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Download Your Polaroid</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Free Option */}
          <div className="border-2 border-gray-200 rounded-xl p-6 hover:border-coral-300 transition-all">
            <div className="flex items-center gap-2 mb-4">
              <Download className="w-6 h-6 text-gray-600" />
              <h3 className="text-xl font-bold text-gray-900">Free e-Polaroid</h3>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600">Perfect for social media</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600">Instant download</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-600">Unlimited downloads</span>
              </div>
              <div className="flex items-start gap-2">
                <X className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-400">Includes watermark</span>
              </div>
            </div>

            <button
              onClick={onDownloadFree}
              className="w-full py-3 bg-gray-100 text-gray-900 rounded-lg font-semibold hover:bg-gray-200 transition-all"
            >
              Download Free
            </button>

            <p className="text-xs text-gray-500 text-center mt-3">
              Watermark: "created by Polafy"
            </p>
          </div>

          {/* Premium Option */}
          <div className="border-2 border-coral-500 rounded-xl p-6 bg-gradient-to-br from-coral-50 to-amber-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-gradient-to-r from-coral-500 to-amber-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
              BEST QUALITY
            </div>

            <div className="flex items-center gap-2 mb-4 mt-2">
              <Sparkles className="w-6 h-6 text-coral-500" />
              <h3 className="text-xl font-bold text-gray-900">Print-Ready JPEG</h3>
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-900 font-medium">High-resolution (3000×3600px)</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-900 font-medium">No watermark</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-900 font-medium">Print-ready quality</span>
              </div>
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-coral-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm text-gray-900 font-medium">Professional finish</span>
              </div>
            </div>

            <button
              onClick={handlePremiumDownload}
              className="w-full py-3 bg-gradient-to-r from-coral-500 to-amber-500 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              {credits > 0 ? 'Download (1 Credit)' : 'Buy Credits to Download'}
            </button>

            <div className="flex items-center justify-between mt-3">
              <p className="text-xs text-gray-600">
                Your balance: <span className="font-bold text-coral-600">{credits} credits</span>
              </p>
              {credits === 0 && (
                <button
                  onClick={() => setShowCreditPurchase(true)}
                  className="text-xs text-coral-600 font-semibold hover:underline"
                >
                  Buy Credits →
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-blue-800">
            <strong>💡 Tip:</strong> Free downloads are perfect for sharing online. Premium downloads are ideal for printing physical Polaroids.
          </p>
        </div>
      </div>
    </div>
  )
}

export default DownloadModal

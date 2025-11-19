import React, { useState, useEffect } from 'react'
import { X, Sparkles, Check, CreditCard, Loader2 } from 'lucide-react'
import { CREDIT_PACKS, CreditPack } from '../types/card'
import { addCredits } from '../utils/credits'
import { useToast } from './Toast'
import { getStripe, createCheckoutSession, verifyPayment } from '../utils/stripe'
import { getUserId } from '../utils/userId'

interface CreditPurchaseModalProps {
  onClose: () => void
  onPurchaseComplete: () => void
}

const CreditPurchaseModal: React.FC<CreditPurchaseModalProps> = ({
  onClose,
  onPurchaseComplete
}) => {
  const { showToast } = useToast()
  const [selectedPack, setSelectedPack] = useState<CreditPack | null>(CREDIT_PACKS[1])
  const [processing, setProcessing] = useState(false)
  const [verifying, setVerifying] = useState(false)

  // Check for payment success on mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const paymentStatus = urlParams.get('payment')
    const sessionId = urlParams.get('session_id')

    if (paymentStatus === 'success' && sessionId) {
      handlePaymentSuccess(sessionId)
      // Clean up URL
      window.history.replaceState({}, '', window.location.pathname)
    } else if (paymentStatus === 'cancelled') {
      showToast('Payment cancelled', 'error')
      // Clean up URL
      window.history.replaceState({}, '', window.location.pathname)
    }
  }, [])

  const handlePaymentSuccess = async (sessionId: string) => {
    setVerifying(true)
    
    try {
      const result = await verifyPayment(sessionId)
      
      if (result.success) {
        addCredits(result.credits)
        showToast(`Successfully purchased ${result.credits} credits!`, 'success')
        onPurchaseComplete()
        onClose()
      } else {
        showToast('Payment verification failed', 'error')
      }
    } catch (error) {
      console.error('Payment verification error:', error)
      showToast('Failed to verify payment', 'error')
    } finally {
      setVerifying(false)
    }
  }

  const handlePurchase = async () => {
    if (!selectedPack) return

    setProcessing(true)

    try {
      const stripe = await getStripe()
      
      if (!stripe) {
        throw new Error('Stripe failed to load')
      }

      const userId = getUserId()
      const { sessionId } = await createCheckoutSession(selectedPack.id, userId)

      // Redirect to Stripe Checkout
      const { error } = await stripe.redirectToCheckout({ sessionId })

      if (error) {
        throw error
      }
    } catch (error) {
      console.error('Payment error:', error)
      showToast('Payment failed. Please try again.', 'error')
      setProcessing(false)
    }
  }

  if (verifying) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl shadow-2xl p-8 text-center">
          <Loader2 className="w-12 h-12 text-coral-500 animate-spin mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">Verifying Payment...</h3>
          <p className="text-gray-600">Please wait while we confirm your purchase</p>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full p-8 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Buy Credits</h2>
            <p className="text-gray-600 mt-1">Get high-resolution print-ready Polaroids</p>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            disabled={processing}
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {CREDIT_PACKS.map((pack) => (
            <button
              key={pack.id}
              onClick={() => setSelectedPack(pack)}
              disabled={processing}
              className={`relative p-6 rounded-xl border-2 transition-all text-left ${
                selectedPack?.id === pack.id
                  ? 'border-coral-500 bg-gradient-to-br from-coral-50 to-amber-50 shadow-lg'
                  : 'border-gray-200 hover:border-coral-300'
              } ${processing ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {pack.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-coral-500 to-amber-500 text-white text-xs font-bold px-3 py-1 rounded-full">
                  POPULAR
                </div>
              )}

              <div className="flex items-center justify-between mb-4">
                <Sparkles className={`w-8 h-8 ${selectedPack?.id === pack.id ? 'text-coral-500' : 'text-gray-400'}`} />
                {selectedPack?.id === pack.id && (
                  <div className="w-6 h-6 bg-coral-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
              </div>

              <div className="mb-2">
                <div className="text-3xl font-bold text-gray-900">{pack.credits}</div>
                <div className="text-sm text-gray-600">Credits</div>
              </div>

              <div className="text-2xl font-bold text-coral-600 mb-4">
                ${pack.price.toFixed(2)}
              </div>

              <div className="text-xs text-gray-500">
                ${(pack.price / pack.credits).toFixed(2)} per credit
              </div>
            </button>
          ))}
        </div>

        <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 mb-6 border border-blue-200">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-600" />
            What You Get
          </h3>
          <ul className="space-y-2">
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span><strong>High-resolution</strong> 3000×3600px JPEG files</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span><strong>No watermark</strong> - clean, professional finish</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span><strong>Print-ready quality</strong> - perfect for physical Polaroids</span>
            </li>
            <li className="flex items-start gap-2 text-sm text-gray-700">
              <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
              <span><strong>Instant download</strong> - use credits anytime</span>
            </li>
          </ul>
        </div>

        <button
          onClick={handlePurchase}
          disabled={!selectedPack || processing}
          className="w-full py-4 bg-gradient-to-r from-coral-500 to-amber-500 text-white rounded-xl font-bold text-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {processing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Redirecting to Stripe...
            </>
          ) : (
            <>
              <CreditCard className="w-5 h-5" />
              Purchase {selectedPack?.credits || 0} Credits for ${selectedPack?.price.toFixed(2) || '0.00'}
            </>
          )}
        </button>

        <div className="mt-4 space-y-2">
          <p className="text-xs text-gray-500 text-center">
            🔒 Secure payment processing by Stripe. Credits never expire.
          </p>
          <p className="text-xs text-gray-400 text-center">
            You'll be redirected to Stripe's secure checkout page
          </p>
        </div>
      </div>
    </div>
  )
}

export default CreditPurchaseModal

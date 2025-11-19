import { loadStripe, Stripe } from '@stripe/stripe-js'

let stripePromise: Promise<Stripe | null> | null = null

export const getStripe = () => {
  if (!stripePromise) {
    const publishableKey = import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY
    
    if (!publishableKey) {
      console.error('Stripe publishable key not found in environment variables')
      return null
    }
    
    stripePromise = loadStripe(publishableKey)
  }
  
  return stripePromise
}

export const createCheckoutSession = async (packId: string, userId?: string) => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001'
    
    const response = await fetch(`${apiUrl}/api/create-checkout-session`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ packId, userId })
    })

    if (!response.ok) {
      throw new Error('Failed to create checkout session')
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Checkout session error:', error)
    throw error
  }
}

export const verifyPayment = async (sessionId: string) => {
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001'
    
    const response = await fetch(`${apiUrl}/api/verify-payment`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ sessionId })
    })

    if (!response.ok) {
      throw new Error('Failed to verify payment')
    }

    const data = await response.json()
    return data
  } catch (error) {
    console.error('Payment verification error:', error)
    throw error
  }
}

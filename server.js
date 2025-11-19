import express from 'express'
import cors from 'cors'
import Stripe from 'stripe'

const app = express()
const PORT = 3001

// Initialize Stripe with secret key
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16'
})

app.use(cors())
app.use(express.json())

// Credit pack configurations
const CREDIT_PACKS = {
  'pack-10': { credits: 10, price: 99, name: '10 Credits' },
  'pack-20': { credits: 20, price: 159, name: '20 Credits' },
  'pack-50': { credits: 50, price: 299, name: '50 Credits' }
}

// Create Stripe Checkout Session
app.post('/api/create-checkout-session', async (req, res) => {
  try {
    const { packId, userId } = req.body

    if (!packId || !CREDIT_PACKS[packId]) {
      return res.status(400).json({ error: 'Invalid pack ID' })
    }

    const pack = CREDIT_PACKS[packId]

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: `Polafy ${pack.name}`,
              description: `${pack.credits} high-resolution print-ready Polaroid downloads`,
              images: ['https://cdn.chatandbuild.com/images/preview.png']
            },
            unit_amount: pack.price
          },
          quantity: 1
        }
      ],
      mode: 'payment',
      success_url: `${req.headers.origin || 'http://localhost:5173'}?payment=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${req.headers.origin || 'http://localhost:5173'}?payment=cancelled`,
      metadata: {
        packId,
        credits: pack.credits.toString(),
        userId: userId || 'anonymous'
      }
    })

    res.json({ sessionId: session.id, url: session.url })
  } catch (error) {
    console.error('Stripe session creation error:', error)
    res.status(500).json({ error: error.message })
  }
})

// Verify payment and get session details
app.post('/api/verify-payment', async (req, res) => {
  try {
    const { sessionId } = req.body

    if (!sessionId) {
      return res.status(400).json({ error: 'Session ID required' })
    }

    const session = await stripe.checkout.sessions.retrieve(sessionId)

    if (session.payment_status === 'paid') {
      res.json({
        success: true,
        credits: parseInt(session.metadata.credits),
        packId: session.metadata.packId
      })
    } else {
      res.json({ success: false })
    }
  } catch (error) {
    console.error('Payment verification error:', error)
    res.status(500).json({ error: error.message })
  }
})

// Stripe webhook endpoint (for production)
app.post('/api/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature']
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET

  if (!webhookSecret) {
    console.warn('Webhook secret not configured')
    return res.status(400).send('Webhook secret not configured')
  }

  try {
    const event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret)

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object
      console.log('Payment successful:', {
        sessionId: session.id,
        credits: session.metadata.credits,
        userId: session.metadata.userId
      })
      
      // In production, you would:
      // 1. Store transaction in database
      // 2. Add credits to user account
      // 3. Send confirmation email
    }

    res.json({ received: true })
  } catch (error) {
    console.error('Webhook error:', error)
    res.status(400).send(`Webhook Error: ${error.message}`)
  }
})

app.listen(PORT, () => {
  console.log(`✅ Payment server running on http://localhost:${PORT}`)
  console.log(`📝 Make sure to set your Stripe keys in .env file`)
})

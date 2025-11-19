# Polafy - Turn Moments into Modern Polaroids

A beautiful web app for creating custom Polaroid-style photos with AI-powered captions and professional print-ready exports.

## 🚀 Features

- **Photo Upload & Editing**: Upload photos and customize with interactive canvas
- **AI-Powered Captions**: Generate creative captions using Claude Vision AI
- **Multiple Layouts**: Classic, Square, and Wide Polaroid formats
- **Professional Typography**: 11 premium Google Fonts
- **Monetization System**:
  - FREE: Unlimited watermarked e-Polaroids
  - PREMIUM: High-res 3000×3600px print-ready JPEGs (credit-based)

## 💳 Payment Integration

This app uses **Stripe** for secure payment processing.

### Setup Instructions

1. **Get Stripe API Keys**:
   - Sign up at [stripe.com](https://stripe.com)
   - Get your test keys from the Stripe Dashboard
   - For production, use live keys

2. **Configure Environment Variables**:
   
   Update `.env` file with your Stripe keys:
   ```env
   VITE_STRIPE_PUBLISHABLE_KEY=pk_test_your_publishable_key_here
   STRIPE_SECRET_KEY=sk_test_your_secret_key_here
   VITE_API_URL=http://localhost:3001
   ```

3. **Start the Payment Server**:
   ```bash
   npm run server
   ```
   
   This starts the Express server on port 3001 for handling Stripe payments.

4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   
   This starts the Vite dev server on port 5173.

### Testing Payments

Use Stripe's test card numbers:
- **Success**: `4242 4242 4242 4242`
- **Decline**: `4000 0000 0000 0002`
- Use any future expiry date and any 3-digit CVC

### Credit Packs

- **10 Credits** = $0.99
- **20 Credits** = $1.59 (Popular)
- **50 Credits** = $2.99

Each credit = 1 high-resolution print-ready download

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Vite, TailwindCSS
- **Payment**: Stripe Checkout
- **Backend**: Express.js (payment server)
- **AI**: Anthropic Claude Vision (via proxy)
- **Storage**: localStorage (credits & user data)

## 📦 Project Structure

```
src/
├── components/
│   ├── CreditPurchaseModal.tsx  # Stripe payment UI
│   ├── DownloadModal.tsx        # Free vs Premium options
│   └── InteractiveCanvas.tsx    # Canvas with download logic
├── utils/
│   ├── stripe.ts                # Stripe integration
│   ├── credits.ts               # Credit management
│   └── userId.ts                # User identification
server.js                        # Express payment server
```

## 🔐 Security Notes

- Never commit `.env` file with real API keys
- Use test keys for development
- Enable Stripe webhooks for production
- Implement proper user authentication for production

## 🚀 Deployment

For production:
1. Set up proper backend server (not localhost)
2. Configure Stripe webhooks
3. Use live Stripe keys
4. Implement user authentication
5. Set up database for transaction history

## 📝 License

MIT

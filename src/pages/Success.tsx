import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, Home, Plus } from 'lucide-react'
import { clearCardData } from '../utils/storage'

const Success: React.FC = () => {
  const navigate = useNavigate()

  const handleCreateAnother = () => {
    clearCardData()
    navigate('/create')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-2xl p-8 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-12 h-12 text-green-600" />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">Success!</h1>
        <p className="text-gray-600 mb-8">
          Your printable greeting card has been sent to your email. Check your inbox for the PDF attachment.
        </p>

        <div className="space-y-3">
          <button
            onClick={handleCreateAnother}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            <Plus className="w-5 h-5" />
            Create Another Card
          </button>

          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </button>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-500">
            Print your card on high-quality cardstock for the best results. Use {' '}
            <span className="font-semibold">5×7 inch</span> paper at {' '}
            <span className="font-semibold">300 DPI</span>.
          </p>
        </div>
      </div>
    </div>
  )
}

export default Success

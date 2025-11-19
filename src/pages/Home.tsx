import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Sparkles, Image, Type, Download } from 'lucide-react'
import HeroBanner from '../components/HeroBanner'

const Home: React.FC = () => {
  const navigate = useNavigate()

  const features = [
    {
      icon: Image,
      title: 'Upload Your Photo',
      description: 'Add your favorite moment and adjust it perfectly within the Polaroid frame'
    },
    {
      icon: Sparkles,
      title: 'AI-Powered Messages',
      description: 'Get personalized message suggestions based on your occasion and recipient'
    },
    {
      icon: Type,
      title: 'Handwritten Fonts',
      description: 'Choose from beautiful handwriting styles to make your card feel authentic'
    },
    {
      icon: Download,
      title: 'Download & Share',
      description: 'Export your Polaroid in multiple formats - perfect for digital or print'
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <HeroBanner />

      <div className="container mx-auto px-4 py-16">
        {/* Features Grid */}
        <div className="max-w-6xl mx-auto mb-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Create Your Perfect Polaroid
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2">
                  {feature.title}
                </h4>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-3xl shadow-2xl p-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Ready to create your Polaroid?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Choose from Classic, Square, or Wide formats. Add your photo, customize with AI, and download instantly.
            </p>
            <button
              onClick={() => navigate('/create')}
              className="px-12 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-lg font-bold rounded-full hover:shadow-2xl hover:scale-105 transition-all"
            >
              Start Creating
            </button>
          </div>
        </div>

        {/* Example Formats */}
        <div className="max-w-6xl mx-auto mt-16">
          <h3 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Choose Your Format
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Classic Polaroid', aspect: 'Portrait 3:4', size: '1500×2000px' },
              { name: 'Square Polaroid', aspect: 'Square 1:1', size: '1800×1800px' },
              { name: 'Wide Instax', aspect: 'Landscape 3:2', size: '2100×1400px' }
            ].map((format, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
              >
                <div className="mb-4 flex items-center justify-center">
                  <div
                    className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg"
                    style={{
                      width: format.aspect === 'Portrait 3:4' ? '120px' : format.aspect === 'Square 1:1' ? '140px' : '180px',
                      height: format.aspect === 'Portrait 3:4' ? '160px' : format.aspect === 'Square 1:1' ? '140px' : '120px'
                    }}
                  />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-2 text-center">
                  {format.name}
                </h4>
                <p className="text-gray-600 text-center mb-1">
                  {format.aspect}
                </p>
                <p className="text-sm text-gray-500 text-center">
                  {format.size}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home

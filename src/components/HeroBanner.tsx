import React from 'react'

const HeroBanner: React.FC = () => {
  return (
    <div className="relative w-full h-64 md:h-80 overflow-hidden bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400">
      {/* Polaroid Grid Overlay */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid grid-cols-6 md:grid-cols-8 gap-4 p-8 transform rotate-3">
          {[...Array(48)].map((_, i) => (
            <div
              key={i}
              className="aspect-[3/4] bg-white rounded-sm shadow-lg transform hover:scale-110 transition-transform"
              style={{
                transform: `rotate(${Math.random() * 10 - 5}deg)`,
                opacity: Math.random() * 0.5 + 0.3
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
          Turn moments into modern Polaroids
        </h2>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl drop-shadow-md">
          Create beautiful, personalized photo cards with AI-powered messages and handwritten fonts
        </p>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-32 h-40 bg-white/10 backdrop-blur-sm rounded-lg transform -rotate-12 hidden md:block" />
      <div className="absolute bottom-10 right-10 w-40 h-32 bg-white/10 backdrop-blur-sm rounded-lg transform rotate-6 hidden md:block" />
      <div className="absolute top-1/2 left-1/4 w-24 h-32 bg-white/10 backdrop-blur-sm rounded-lg transform -rotate-6 hidden lg:block" />
    </div>
  )
}

export default HeroBanner

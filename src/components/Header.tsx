import React from 'react'

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-start">
          <div className="text-left">
            <h1 className="text-4xl font-bold bg-gradient-to-r from-coral-500 via-amber-500 to-sky-400 bg-clip-text text-transparent">
              Polafy
            </h1>
            <p className="text-sm text-gray-600 font-medium mt-1">Turn moments into modern Polaroids</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header

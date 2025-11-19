import React from 'react'
import { Heart } from 'lucide-react'

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center space-y-2">
          <p className="text-sm text-gray-600 flex items-center justify-center gap-2">
            Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> by SnapCard
          </p>
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} SnapCard. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

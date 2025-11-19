import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import { ToastProvider } from './components/Toast'

function App() {
  return (
    <ToastProvider>
      <Router>
        <div className="min-h-screen">
          {/* Header */}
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

          {/* Routes */}
          <Routes>
            <Route path="/" element={<Landing />} />
          </Routes>

          {/* Footer */}
          <footer className="bg-gradient-to-br from-coral-50 to-amber-50 border-t border-gray-200 mt-16">
            <div className="container mx-auto px-4 py-12">
              <div className="text-center space-y-4">
                <h3 className="text-xl font-bold bg-gradient-to-r from-coral-500 to-amber-500 bg-clip-text text-transparent">
                  Polafy
                </h3>
                <p className="text-gray-600 text-sm max-w-md mx-auto">
                  Turn your moments into beautiful modern Polaroids with AI-powered personalization.
                </p>
                <div className="border-t border-gray-200 pt-6 text-sm text-gray-600">
                  <p>© 2024 Polafy. Built with ❤️ using ChatAndBuild.</p>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </ToastProvider>
  )
}

export default App

import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'
import Button from './Button'

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true)
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  const navLinks = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/generator', label: 'QR Generator', icon: '✨' },
    { path: '/scanner', label: 'QR Scanner', icon: '🔍' },
  ]

  return (
    <>
      {/* Mobile toggle button */}
      <button
        className="md:hidden fixed bottom-6 right-6 z-40 p-3 bg-gradient-to-r from-cyber-500 to-primary text-white rounded-full shadow-neon hover:shadow-neon-lg transition-all active:scale-95"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-xl">{isOpen ? '✕' : '☰'}</span>
      </button>

      {/* Sidebar */}
      <div
        className={`
          fixed left-0 top-16 h-[calc(100vh-4rem)] w-64 bg-gradient-to-br from-slate-900 to-slate-950 border-r border-slate-800
          transform transition-transform duration-300 z-30
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          md:relative md:top-0 md:h-screen
        `}
      >
        <div className="flex flex-col h-full">
          {/* Navigation Links */}
          <nav className="flex-1 px-3 py-6 space-y-2">
            {navLinks.map((link, idx) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`
                  flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-300
                  group animate-fade-up
                  ${
                    isActive(link.path)
                      ? 'bg-gradient-to-r from-cyber-500 to-primary text-white shadow-neon'
                      : 'text-gray-400 hover:text-white hover:bg-slate-800 border-2 border-transparent hover:border-slate-700'
                  }
                `}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <span className="text-xl">{link.icon}</span>
                <span className="font-medium text-sm uppercase tracking-wide">{link.label}</span>
                {isActive(link.path) && (
                  <span className="ml-auto w-2 h-2 bg-white rounded-full animate-pulse"></span>
                )}
              </Link>
            ))}
          </nav>

          {/* Quick Stats */}
          <div className="px-3 py-4 border-t border-slate-800">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Quick Stats</p>
            <div className="space-y-2">
              <div className="p-2 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-cyber-500/30 transition-colors">
                <p className="text-xs text-gray-400">Today's Scans</p>
                <p className="text-lg font-bold text-cyber-500">48</p>
              </div>
              <div className="p-2 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-cyber-500/30 transition-colors">
                <p className="text-xs text-gray-400">Generated</p>
                <p className="text-lg font-bold text-neon-green">12</p>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="px-3 py-4 border-t border-slate-800 space-y-2">
            <Button variant="secondary" className="w-full text-xs justify-center" size="sm">
              ⚙️ Settings
            </Button>
            <Button variant="ghost" className="w-full text-xs justify-center" size="sm">
              🚪 Logout
            </Button>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden backdrop-blur-xs"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  )
}

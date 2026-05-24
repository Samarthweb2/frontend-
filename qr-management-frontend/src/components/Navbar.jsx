import { Link } from 'react-router-dom'
import Button from './Button'

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-slate-900 via-slate-900 to-slate-950 border-b border-slate-800 sticky top-0 z-50 backdrop-blur-md bg-opacity-80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyber-500 to-neon-green rounded-lg blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                <div className="relative w-8 h-8 bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg flex items-center justify-center border border-cyber-500/50">
                  <span className="text-white font-display text-lg font-bold">⬚</span>
                </div>
              </div>
              <span className="font-display text-xl font-bold text-white group-hover:text-cyber-500 transition-colors">
                QR Manager
              </span>
            </div>
          </Link>

          {/* Right section */}
          <div className="flex items-center space-x-3">
            {/* Notifications */}
            <button className="relative p-2.5 rounded-lg hover:bg-slate-800 transition-colors group">
              <svg
                className="w-5 h-5 text-gray-400 group-hover:text-cyber-500 transition-colors"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                />
              </svg>
              <span className="absolute top-1 right-1 w-2 h-2 bg-neon-green rounded-full animate-pulse"></span>
            </button>

            {/* Profile */}
            <div className="flex items-center space-x-3 pl-3 border-l border-slate-700">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-white">John Doe</p>
                <p className="text-xs text-gray-400">Admin</p>
              </div>
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyber-500 to-neon-green flex items-center justify-center text-white font-display font-bold hover:shadow-neon transition-all cursor-pointer">
                JD
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

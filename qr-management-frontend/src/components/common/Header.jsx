import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header className="bg-white dark:bg-gray-800 shadow">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-600">
          QR Manager
        </Link>
        <div className="flex space-x-4">
          <Link to="/dashboard" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
            Dashboard
          </Link>
          <Link to="/generator" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
            Generator
          </Link>
          <Link to="/scanner" className="text-gray-600 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
            Scanner
          </Link>
        </div>
      </nav>
    </header>
  )
}

import { Link, useLocation } from 'react-router-dom'

export default function SidebarCommon() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <aside className="w-64 bg-gray-800 text-white p-4">
      <div className="space-y-2">
        <Link
          to="/dashboard"
          className={`block px-4 py-2 rounded ${
            isActive('/dashboard') ? 'bg-blue-600' : 'hover:bg-gray-700'
          }`}
        >
          Dashboard
        </Link>
        <Link
          to="/generator"
          className={`block px-4 py-2 rounded ${
            isActive('/generator') ? 'bg-blue-600' : 'hover:bg-gray-700'
          }`}
        >
          QR Generator
        </Link>
        <Link
          to="/scanner"
          className={`block px-4 py-2 rounded ${
            isActive('/scanner') ? 'bg-blue-600' : 'hover:bg-gray-700'
          }`}
        >
          QR Scanner
        </Link>
      </div>
    </aside>
  )
}

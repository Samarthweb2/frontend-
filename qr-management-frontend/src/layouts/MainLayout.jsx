import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'

export default function MainLayout({ children }) {
  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <Navbar />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <div className="p-4 md:p-8 bg-gradient-to-br from-slate-950/50 to-slate-900/30 backdrop-blur-xs">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
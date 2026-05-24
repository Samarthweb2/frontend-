import MainLayout from '../layouts/MainLayout'
import Card from '../components/Card'
import Button from '../components/Button'
import { useState, useEffect } from 'react'

export default function Dashboard() {
  const [stats, setStats] = useState({
    totalQRCodes: 156,
    generatedToday: 12,
    scannedToday: 48,
    activeUsers: 23,
  })

  const recentActivity = [
    { id: 1, action: 'Generated QR Code', timestamp: '2 hours ago', status: 'completed', icon: '✨' },
    { id: 2, action: 'Scanned QR Code', timestamp: '4 hours ago', status: 'completed', icon: '🔍' },
    { id: 3, action: 'Created Campaign', timestamp: '1 day ago', status: 'completed', icon: '📊' },
    { id: 4, action: 'Shared QR Code', timestamp: '2 days ago', status: 'completed', icon: '📤' },
  ]

  return (
    <MainLayout>
      <div className="space-y-10">
        {/* Header Section */}
        <div className="animate-fade-in">
          <h1 className="heading-2 mb-2">Dashboard</h1>
          <p className="text-gray-400 text-lg">
            Real-time overview of your QR management activity
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total QR Codes */}
          <Card variant="default" className="group animate-fade-up stagger-1 hover:from-slate-800">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium uppercase tracking-wide">
                    Total QR Codes
                  </p>
                  <p className="heading-3 text-white mt-2">
                    {stats.totalQRCodes}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-cyber-500/20 to-cyber-600/10 rounded-xl flex items-center justify-center group-hover:from-cyber-500/30 transition-all border border-cyber-500/20">
                  <span className="text-xl">⬜</span>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-700/50">
                <span className="text-neon-green text-sm font-semibold">+5 this week</span>
              </div>
            </div>
          </Card>

          {/* Generated Today */}
          <Card variant="default" className="group animate-fade-up stagger-2 hover:from-slate-800">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium uppercase tracking-wide">
                    Generated Today
                  </p>
                  <p className="heading-3 text-white mt-2">
                    {stats.generatedToday}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-neon-green/20 to-neon-green/10 rounded-xl flex items-center justify-center group-hover:from-neon-green/30 transition-all border border-neon-green/20">
                  <span className="text-xl">✨</span>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-700/50">
                <span className="text-neon-green text-sm font-semibold">+2 since yesterday</span>
              </div>
            </div>
          </Card>

          {/* Scanned Today */}
          <Card variant="default" className="group animate-fade-up stagger-3 hover:from-slate-800">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium uppercase tracking-wide">
                    Scanned Today
                  </p>
                  <p className="heading-3 text-white mt-2">
                    {stats.scannedToday}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-neon-cyan/20 to-neon-cyan/10 rounded-xl flex items-center justify-center group-hover:from-neon-cyan/30 transition-all border border-neon-cyan/20">
                  <span className="text-xl">🔍</span>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-700/50">
                <span className="text-neon-green text-sm font-semibold">+12 since yesterday</span>
              </div>
            </div>
          </Card>

          {/* Active Users */}
          <Card variant="default" className="group animate-fade-up stagger-4 hover:from-slate-800">
            <div className="space-y-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-gray-400 text-sm font-medium uppercase tracking-wide">
                    Active Users
                  </p>
                  <p className="heading-3 text-white mt-2">
                    {stats.activeUsers}
                  </p>
                </div>
                <div className="w-12 h-12 bg-gradient-to-br from-neon-pink/20 to-neon-pink/10 rounded-xl flex items-center justify-center group-hover:from-neon-pink/30 transition-all border border-neon-pink/20">
                  <span className="text-xl">👥</span>
                </div>
              </div>
              <div className="pt-2 border-t border-slate-700/50">
                <span className="text-neon-green text-sm font-semibold">+3 this month</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card variant="default" className="animate-fade-up stagger-5">
          <div className="space-y-2 mb-6">
            <h2 className="heading-3 text-white">Recent Activity</h2>
            <p className="text-gray-400 text-sm">Latest operations on your account</p>
          </div>

          <div className="space-y-3">
            {recentActivity.map((activity, idx) => (
              <div
                key={activity.id}
                className="flex items-center justify-between p-4 bg-slate-800/30 rounded-lg border border-slate-700/30 hover:border-cyber-500/30 hover:bg-slate-800/50 transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${0.5 + idx * 0.1}s` }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyber-500/20 to-cyber-600/10 rounded-lg flex items-center justify-center text-lg">
                    {activity.icon}
                  </div>
                  <div>
                    <p className="text-white font-medium">{activity.action}</p>
                    <p className="text-gray-500 text-sm">{activity.timestamp}</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-green-500/20 border border-green-500/30 text-green-400 text-xs font-semibold rounded-full">
                  {activity.status.charAt(0).toUpperCase() + activity.status.slice(1)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-slate-700/50">
            <Button variant="outline" className="w-full justify-center">
              View all activity →
            </Button>
          </div>
        </Card>
      </div>
    </MainLayout>
  )
}

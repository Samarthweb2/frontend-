import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Input from '../components/Input'
import Card from '../components/Card'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Simulate login
    setTimeout(() => {
      if (email && password) {
        navigate('/dashboard')
      } else {
        setError('Please fill in all fields')
      }
      setLoading(false)
    }, 500)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-float"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Animated glow effect */}
        <div className="absolute -inset-1 bg-gradient-to-r from-cyber-500 to-neon-green rounded-2xl blur-lg opacity-0 group-hover:opacity-100 transition duration-1000 group hover:duration-200 -z-10"></div>

        <Card variant="glass" className="shadow-neon">
          {/* Logo Section */}
          <div className="text-center mb-10 animate-fade-in">
            <div className="relative inline-block mb-6">
              <div className="absolute inset-0 bg-gradient-to-r from-cyber-500 to-neon-green rounded-xl blur-xl opacity-50"></div>
              <div className="relative w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl flex items-center justify-center border border-cyber-500/50 group hover:border-cyber-500 transition-all">
                <span className="text-white font-display text-3xl font-bold">⬚</span>
              </div>
            </div>
            <h1 className="heading-2 bg-gradient-to-r from-cyber-500 to-neon-cyan bg-clip-text text-transparent">
              QR Manager
            </h1>
            <p className="text-gray-400 mt-2 font-light">
              Next-gen QR Management Platform
            </p>
          </div>

          {/* Form Section */}
          <form onSubmit={handleLogin} className="space-y-5">
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 text-red-300 rounded-lg text-sm animate-fade-up">
                <span className="font-medium">Error: </span>{error}
              </div>
            )}

            <div className="animate-fade-up stagger-1">
              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="animate-fade-up stagger-2">
              <Input
                label="Password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between text-sm animate-fade-up stagger-3">
              <label className="flex items-center cursor-pointer group">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-slate-600 bg-slate-800 checked:bg-cyber-500 checked:border-cyber-500 cursor-pointer transition-colors"
                />
                <span className="ml-2 text-gray-400 group-hover:text-gray-300 transition-colors">Remember me</span>
              </label>
              <a href="#" className="text-cyber-500 hover:text-cyber-400 font-medium transition-colors">
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full animate-fade-up stagger-4 font-semibold"
              disabled={loading}
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <span className="inline-block w-4 h-4 border-2 border-transparent border-t-white rounded-full animate-spin mr-2"></span>
                  Logging in...
                </span>
              ) : (
                'Login'
              )}
            </Button>
          </form>

          {/* Footer */}
          <div className="text-center mt-8 pt-6 border-t border-slate-700/50 animate-fade-up stagger-5">
            <p className="text-gray-400">
              Don't have an account?{' '}
              <a href="#" className="text-cyber-500 hover:text-cyber-400 font-semibold transition-colors">
                Create one
              </a>
            </p>
          </div>
        </Card>

        {/* Security badge */}
        <div className="text-center mt-6 text-xs text-gray-500 flex items-center justify-center gap-2">
          <span className="w-2 h-2 bg-green-500 rounded-full"></span>
          <span>Secured with SSL encryption</span>
        </div>
      </div>
    </div>
  )
}

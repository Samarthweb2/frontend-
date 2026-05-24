import { useState, useRef } from 'react'
import QRCode from 'qrcode.react'
import MainLayout from '../layouts/MainLayout'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'

export default function Generator() {
  const [qrValue, setQrValue] = useState('https://example.com')
  const [size, setSize] = useState(256)
  const [errorLevel, setErrorLevel] = useState('H')
  const [copied, setCopied] = useState(false)
  const qrRef = useRef()

  const [formData, setFormData] = useState({
    text: 'https://example.com',
    color: '#000000',
    bgColor: '#FFFFFF',
  })

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
    setQrValue(value)
  }

  const handleDownload = () => {
    const element = qrRef.current.querySelector('canvas')
    const url = element.toDataURL('image/png')
    const link = document.createElement('a')
    link.download = 'qrcode.png'
    link.href = url
    link.click()
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'QR Code',
          text: 'Check out this QR code!',
          url: qrValue,
        })
      } catch (err) {
        console.log('Error sharing:', err)
      }
    }
  }

  const presetValues = [
    { label: 'Website', value: 'https://example.com', icon: '🌐' },
    { label: 'GitHub', value: 'https://github.com', icon: '🐙' },
    { label: 'Email', value: 'contact@example.com', icon: '📧' },
    { label: 'WiFi', value: 'WIFI:S:name;P:pass;;', icon: '📡' },
    { label: 'Phone', value: '+1234567890', icon: '📱' },
    { label: 'vCard', value: 'BEGIN:VCARD\nFN:John Doe\nEND:VCARD', icon: '🧑' },
  ]

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header Section */}
        <div className="animate-fade-in">
          <h1 className="heading-2 mb-2">QR Code Generator</h1>
          <p className="text-gray-400 text-lg">
            Create professional QR codes instantly with custom settings
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-1 space-y-6">
            {/* Main Controls */}
            <Card variant="default" className="animate-fade-up stagger-1">
              <div className="space-y-5">
                <Input
                  label="QR Code Content"
                  type="text"
                  name="text"
                  placeholder="Enter URL, text, or data"
                  value={formData.text}
                  onChange={handleInputChange}
                />

                {/* Size Slider */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wide">
                      Size
                    </label>
                    <span className="text-lg font-bold text-cyber-500">{size}px</span>
                  </div>
                  <input
                    type="range"
                    min="128"
                    max="512"
                    value={size}
                    onChange={(e) => setSize(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyber-500"
                  />
                </div>

                {/* Error Correction */}
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wide">
                    Error Correction
                  </label>
                  <select
                    value={errorLevel}
                    onChange={(e) => setErrorLevel(e.target.value)}
                    className="w-full px-4 py-2.5 bg-slate-800/50 border-2 border-slate-700 text-white rounded-lg focus:border-cyber-500 focus:ring-2 focus:ring-cyber-500/30 transition-all"
                  >
                    <option value="L">Low (7%)</option>
                    <option value="M">Medium (15%)</option>
                    <option value="Q">Quartile (25%)</option>
                    <option value="H">High (30%)</option>
                  </select>
                </div>

                {/* Color Pickers */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                      QR Color
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        name="color"
                        value={formData.color}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, color: e.target.value }))
                        }
                        className="w-10 h-10 rounded-lg cursor-pointer border-2 border-slate-700 hover:border-cyber-500"
                      />
                      <span className="text-xs text-gray-400 font-mono">{formData.color}</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                      Background
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        name="bgColor"
                        value={formData.bgColor}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, bgColor: e.target.value }))
                        }
                        className="w-10 h-10 rounded-lg cursor-pointer border-2 border-slate-700 hover:border-cyber-500"
                      />
                      <span className="text-xs text-gray-400 font-mono">{formData.bgColor}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-2 pt-4 border-t border-slate-700/50">
                  <Button onClick={handleDownload} variant="primary" className="font-semibold">
                    📥 Download
                  </Button>
                  <Button onClick={handleShare} variant="secondary" className="font-semibold">
                    📤 Share
                  </Button>
                </div>
              </div>
            </Card>

            {/* Presets */}
            <Card variant="default" className="animate-fade-up stagger-2">
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-white uppercase tracking-wide">Quick Presets</h3>
                <div className="grid grid-cols-2 gap-2">
                  {presetValues.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setFormData((prev) => ({ ...prev, text: preset.value }))
                        setQrValue(preset.value)
                      }}
                      className="flex flex-col items-center gap-2 p-3 bg-slate-800/30 hover:bg-slate-800/60 border border-slate-700 hover:border-cyber-500 rounded-lg transition-all group"
                    >
                      <span className="text-2xl group-hover:scale-110 transition-transform">{preset.icon}</span>
                      <span className="text-xs font-medium text-gray-400 group-hover:text-cyber-500">{preset.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Preview Section */}
          <div className="lg:col-span-2">
            <Card variant="default" className="animate-fade-up stagger-2 h-full">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="heading-3 text-white">Preview</h2>
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Live</span>
                </div>

                {/* QR Code Display */}
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyber-500 to-neon-green rounded-2xl blur-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                  <div
                    ref={qrRef}
                    className="relative p-12 bg-gradient-to-br from-white to-gray-50 rounded-2xl flex items-center justify-center border-2 border-slate-700 min-h-[400px]"
                  >
                    <QRCode
                      value={qrValue}
                      size={size}
                      level={errorLevel}
                      includeMargin
                      renderAs="canvas"
                      fgColor={formData.color}
                      bgColor={formData.bgColor}
                    />
                  </div>
                </div>

                {/* QR Code Details */}
                <div className="grid grid-cols-2 gap-4 p-4 bg-slate-800/30 rounded-lg border border-slate-700/50">
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Content</p>
                    <p className="text-sm text-white font-mono truncate mt-1">{qrValue}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Resolution</p>
                    <p className="text-sm text-cyber-500 font-semibold mt-1">{size}×{size} px</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

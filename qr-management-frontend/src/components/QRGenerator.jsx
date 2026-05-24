import { useState, useRef } from 'react'
import QRCode from 'qrcode.react'
import Button from './Button'
import Input from './Input'

export default function QRGenerator() {
  const [qrValue, setQrValue] = useState('https://example.com')
  const [size, setSize] = useState(256)
  const [errorLevel, setErrorLevel] = useState('H')
  const [copied, setCopied] = useState(false)
  const qrRef = useRef()

  const handleInputChange = (e) => {
    setQrValue(e.target.value)
  }

  const handleDownload = () => {
    const element = qrRef.current.querySelector('canvas')
    const url = element.toDataURL('image/png')
    const link = document.createElement('a')
    link.download = 'qrcode.png'
    link.href = url
    link.click()
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(qrValue)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <Input
          label="QR Code Data"
          type="text"
          placeholder="Enter URL or text"
          value={qrValue}
          onChange={handleInputChange}
        />
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className="text-xs"
        >
          {copied ? '✓ Copied!' : 'Copy'}
        </Button>
      </div>

      {/* Size Slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wide">
            QR Code Size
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
          style={{
            background: `linear-gradient(to right, rgb(6, 182, 212) 0%, rgb(6, 182, 212) ${((size - 128) / (512 - 128)) * 100}%, rgb(30, 41, 59) ${((size - 128) / (512 - 128)) * 100}%, rgb(30, 41, 59) 100%)`
          }}
        />
        <div className="flex justify-between text-xs text-gray-500">
          <span>128px</span>
          <span>512px</span>
        </div>
      </div>

      {/* Error Correction Level */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-gray-300 uppercase tracking-wide">
          Error Correction
        </label>
        <div className="grid grid-cols-4 gap-2">
          {['L', 'M', 'Q', 'H'].map((level) => (
            <button
              key={level}
              onClick={() => setErrorLevel(level)}
              className={`py-2 px-3 rounded-lg font-semibold text-sm transition-all duration-200 ${
                errorLevel === level
                  ? 'bg-gradient-to-r from-cyber-500 to-primary text-white shadow-neon'
                  : 'bg-slate-800 text-gray-400 border border-slate-700 hover:border-cyber-500'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* QR Code Preview */}
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-cyber-500 to-neon-green rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
        <div
          ref={qrRef}
          className="relative p-8 bg-gradient-to-br from-white to-gray-50 rounded-2xl flex items-center justify-center border-2 border-slate-700 group-hover:border-cyber-500 transition-all duration-300"
        >
          <QRCode
            value={qrValue}
            size={size}
            level={errorLevel}
            includeMargin
            renderAs="canvas"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          onClick={handleDownload}
          variant="primary"
          className="font-semibold"
        >
          📥 Download
        </Button>
        <Button
          variant="secondary"
          className="font-semibold"
        >
          📋 Print
        </Button>
      </div>
    </div>
  )
}


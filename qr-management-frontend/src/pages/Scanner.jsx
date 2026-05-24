import { useState, useEffect, useRef } from 'react'
import { Html5QrcodeScanner } from 'html5-qrcode'
import MainLayout from '../layouts/MainLayout'
import Card from '../components/Card'
import Button from '../components/Button'

export default function Scanner() {
  const [scanResult, setScanResult] = useState(null)
  const [isScanning, setIsScanning] = useState(false)
  const [scannedCodes, setScannedCodes] = useState([
    { id: 1, value: 'https://example.com', time: '2 hours ago' },
    { id: 2, value: 'https://github.com', time: '4 hours ago' },
    { id: 3, value: '+1-234-567-8900', time: '1 day ago' },
  ])
  const scannerRef = useRef(null)
  const html5QrcodeScanner = useRef(null)

  useEffect(() => {
    if (isScanning && scannerRef.current) {
      try {
        html5QrcodeScanner.current = new Html5QrcodeScanner(
          'qr-reader',
          { fps: 10, qrbox: { width: 250, height: 250 } },
          false
        )

        html5QrcodeScanner.current.render(
          (decodedText) => {
            setScanResult(decodedText)
            setScannedCodes((prev) => [
              { id: Date.now(), value: decodedText, time: 'just now' },
              ...prev,
            ])
            // Stop scanning after successful read
            html5QrcodeScanner.current.pause()
          },
          (error) => {
            // Handle scan error silently
          }
        )
      } catch (err) {
        console.error('Scanner initialization failed:', err)
      }
    }

    return () => {
      if (html5QrcodeScanner.current) {
        try {
          html5QrcodeScanner.current.clear()
        } catch (err) {
          console.error('Error clearing scanner:', err)
        }
      }
    }
  }, [isScanning])

  const handleStartScanning = () => {
    setIsScanning(true)
    setScanResult(null)
  }

  const handleStopScanning = () => {
    setIsScanning(false)
    if (html5QrcodeScanner.current) {
      try {
        html5QrcodeScanner.current.clear()
      } catch (err) {
        console.error('Error stopping scanner:', err)
      }
    }
  }

  const handleResume = () => {
    if (html5QrcodeScanner.current) {
      html5QrcodeScanner.current.resume()
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">QR Scanner</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Scan QR codes using your camera to extract data instantly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Scanner Section */}
          <div className="lg:col-span-2">
            <Card header="Camera Scanner">
              {isScanning ? (
                <div className="space-y-4">
                  <div
                    id="qr-reader"
                    className="w-full rounded-lg overflow-hidden"
                    style={{ minHeight: '400px' }}
                  />
                  <div className="flex gap-2">
                    <Button
                      onClick={handleStopScanning}
                      variant="danger"
                      className="flex-1"
                    >
                      🛑 Stop Scanning
                    </Button>
                    <Button
                      onClick={handleResume}
                      variant="secondary"
                      className="flex-1"
                    >
                      ▶️ Resume
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-32 text-center">
                  <div className="text-6xl mb-4">📱</div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">
                    Click below to start scanning QR codes with your camera
                  </p>
                  <Button onClick={handleStartScanning} variant="primary" size="lg">
                    🔍 Start Scanning
                  </Button>
                </div>
              )}
            </Card>

            {/* Result Card */}
            {scanResult && (
              <Card header="Scan Result" className="mt-6 border-2 border-green-500">
                <div className="space-y-4">
                  <div className="p-4 bg-green-50 dark:bg-green-900 rounded-lg">
                    <p className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                      Scanned Data:
                    </p>
                    <p className="text-lg font-mono text-gray-900 dark:text-white break-all">
                      {scanResult}
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <Button
                      onClick={() => copyToClipboard(scanResult)}
                      variant="secondary"
                      className="flex-1"
                    >
                      📋 Copy
                    </Button>
                    {scanResult.startsWith('http') && (
                      <Button
                        onClick={() => window.open(scanResult, '_blank')}
                        variant="primary"
                        className="flex-1"
                      >
                        🔗 Open
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* History Section */}
          <div>
            <Card header={`Scan History (${scannedCodes.length})`}>
              <div className="space-y-3">
                {scannedCodes.length > 0 ? (
                  scannedCodes.map((code) => (
                    <div
                      key={code.id}
                      className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg group hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                            {code.value}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            {code.time}
                          </p>
                        </div>
                        <button
                          onClick={() => copyToClipboard(code.value)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-200 dark:hover:bg-gray-500 rounded"
                          title="Copy"
                        >
                          📋
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                    No scans yet
                  </p>
                )}
              </div>
            </Card>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mt-6">
              <Card>
                <div className="text-center">
                  <p className="text-2xl mb-2">✅</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Total Scans
                  </p>
                  <p className="text-lg font-bold text-blue-600">
                    {scannedCodes.length}
                  </p>
                </div>
              </Card>

              <Card>
                <div className="text-center">
                  <p className="text-2xl mb-2">📊</p>
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Success Rate
                  </p>
                  <p className="text-lg font-bold text-green-600">100%</p>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  )
}

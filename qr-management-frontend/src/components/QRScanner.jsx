import { useState, useEffect, useRef } from 'react'
import { Html5QrcodeScanner } from 'html5-qrcode'
import Button from './Button'

export default function QRScanner() {
  const [scanResult, setScanResult] = useState(null)
  const [isScanning, setIsScanning] = useState(false)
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
            html5QrcodeScanner.current.pause()
          },
          (error) => {
            // Handle error silently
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

  return (
    <div className="space-y-4">
      {isScanning ? (
        <>
          <div id="qr-reader" style={{ width: '100%', minHeight: '400px' }} />
          <Button
            onClick={handleStopScanning}
            variant="danger"
            className="w-full"
          >
            Stop Scanning
          </Button>
        </>
      ) : (
        <Button
          onClick={handleStartScanning}
          variant="primary"
          className="w-full"
        >
          Start Scanner
        </Button>
      )}

      {scanResult && (
        <div className="p-4 bg-green-100 dark:bg-green-900 rounded-lg">
          <p className="text-sm font-medium text-green-800 dark:text-green-200">
            Result: {scanResult}
          </p>
        </div>
      )}
    </div>
  )
}

import { useState, useCallback } from 'react'

export function useQR() {
  const [qrCodes, setQrCodes] = useState([
    { id: 1, text: 'https://example.com', created: new Date().toISOString() },
    { id: 2, text: 'https://github.com', created: new Date().toISOString() },
  ])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)

  const generateQR = useCallback((text) => {
    setIsLoading(true)
    setError(null)

    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const newQR = {
          id: Date.now(),
          text,
          created: new Date().toISOString(),
        }
        setQrCodes((prev) => [newQR, ...prev])
        setIsLoading(false)
        resolve(newQR)
      }, 500)
    })
  }, [])

  const deleteQR = useCallback((id) => {
    setQrCodes((prev) => prev.filter((qr) => qr.id !== id))
  }, [])

  const getQRById = useCallback(
    (id) => {
      return qrCodes.find((qr) => qr.id === id)
    },
    [qrCodes]
  )

  return {
    qrCodes,
    isLoading,
    error,
    generateQR,
    deleteQR,
    getQRById,
  }
}

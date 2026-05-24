import axiosClient from './axiosClient'

/**
 * Generate QR code
 */
export const generateQRCode = async (data) => {
  try {
    const response = await axiosClient.post('/qr/generate', { data })
    return response.data
  } catch (error) {
    console.error('Error generating QR code:', error)
    throw error
  }
}

/**
 * Get all QR codes
 */
export const getAllQRCodes = async () => {
  try {
    const response = await axiosClient.get('/qr/all')
    return response.data
  } catch (error) {
    console.error('Error fetching QR codes:', error)
    throw error
  }
}

/**
 * Get QR code by ID
 */
export const getQRCodeById = async (id) => {
  try {
    const response = await axiosClient.get(`/qr/${id}`)
    return response.data
  } catch (error) {
    console.error('Error fetching QR code:', error)
    throw error
  }
}

/**
 * Delete QR code
 */
export const deleteQRCode = async (id) => {
  try {
    const response = await axiosClient.delete(`/qr/${id}`)
    return response.data
  } catch (error) {
    console.error('Error deleting QR code:', error)
    throw error
  }
}

/**
 * Update QR code
 */
export const updateQRCode = async (id, data) => {
  try {
    const response = await axiosClient.put(`/qr/${id}`, data)
    return response.data
  } catch (error) {
    console.error('Error updating QR code:', error)
    throw error
  }
}

/**
 * Scan QR code
 */
export const scanQRCode = async (data) => {
  try {
    const response = await axiosClient.post('/qr/scan', { data })
    return response.data
  } catch (error) {
    console.error('Error scanning QR code:', error)
    throw error
  }
}

/**
 * Get QR code statistics
 */
export const getQRStatistics = async () => {
  try {
    const response = await axiosClient.get('/qr/statistics')
    return response.data
  } catch (error) {
    console.error('Error fetching statistics:', error)
    throw error
  }
}

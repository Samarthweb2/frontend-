import create from 'zustand'

export const useQRStore = create((set, get) => ({
  qrCodes: [
    { id: 1, text: 'https://example.com', created: new Date().toISOString() },
    { id: 2, text: 'https://github.com', created: new Date().toISOString() },
  ],
  isLoading: false,
  error: null,

  generateQR: (text) => {
    set({ isLoading: true, error: null })

    // Simulate API call
    return new Promise((resolve) => {
      setTimeout(() => {
        const newQR = {
          id: Date.now(),
          text,
          created: new Date().toISOString(),
        }
        set((state) => ({
          qrCodes: [newQR, ...state.qrCodes],
          isLoading: false,
        }))
        resolve(newQR)
      }, 500)
    })
  },

  deleteQR: (id) => {
    set((state) => ({
      qrCodes: state.qrCodes.filter((qr) => qr.id !== id),
    }))
  },

  getQRById: (id) => {
    const state = get()
    return state.qrCodes.find((qr) => qr.id === id)
  },

  addQR: (qr) => {
    set((state) => ({
      qrCodes: [qr, ...state.qrCodes],
    }))
  },

  setQRCodes: (qrCodes) => {
    set({ qrCodes })
  },
}))

import { createContext, useContext, useState, useCallback } from 'react'

const QRContext = createContext()

export const useQR = () => {
  const context = useContext(QRContext)
  if (!context) {
    throw new Error('useQR must be used within QRProvider')
  }
  return context
}

export const QRProvider = ({ children }) => {
  const [qrType, setQRType] = useState('url')
  const [qrData, setQRData] = useState({})
  const [qrOptions, setQROptions] = useState({
    size: 300,
    fgColor: '#000000',
    bgColor: '#FFFFFF',
    errorCorrectionLevel: 'M',
    margin: 4
  })
  const [generatedQR, setGeneratedQR] = useState(null)
  const [loading, setLoading] = useState(false)

  const updateQRType = useCallback((type) => {
    setQRType(type)
    setQRData({}) // Reset data when type changes
    setGeneratedQR(null)
  }, [])

  const updateQRData = useCallback((data) => {
    setQRData(prev => ({ ...prev, ...data }))
  }, [])

  const updateQROptions = useCallback((options) => {
    setQROptions(prev => ({ ...prev, ...options }))
  }, [])

  const resetQR = useCallback(() => {
    setQRType('url')
    setQRData({})
    setQROptions({
      size: 300,
      fgColor: '#000000',
      bgColor: '#FFFFFF',
      errorCorrectionLevel: 'M',
      margin: 4
    })
    setGeneratedQR(null)
  }, [])

  const value = {
    qrType,
    qrData,
    qrOptions,
    generatedQR,
    loading,
    setLoading,
    updateQRType,
    updateQRData,
    updateQROptions,
    setGeneratedQR,
    resetQR
  }

  return <QRContext.Provider value={value}>{children}</QRContext.Provider>
}

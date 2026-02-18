import { useState } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import { qrAPI } from '../utils/api'
import { toast } from 'react-toastify'
import { storage } from '../utils/storage'

export const useQRGenerator = () => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  /**
   * Generate QR code (client-side or server-side based on complexity)
   * @param {string} type - QR type
   * @param {Object} data - QR data
   * @param {Object} options - QR options
   * @returns {Promise<string>} Base64 QR code
   */
  const generateQR = async (type, data, options = {}) => {
    setLoading(true)
    setError(null)

    try {
      // For simple cases, generate client-side
      if (isSimpleQR(type, options)) {
        const qrCode = await generateClientSide(type, data, options)
        
        // Save to history
        saveToHistory(type, data, options, qrCode)
        
        setLoading(false)
        return qrCode
      }

      // For complex cases, use API
      const response = await qrAPI.generateQR({ type, data, options })
      
      // Save to history
      saveToHistory(type, data, options, response.data.qrCode)
      
      setLoading(false)
      return response.data.qrCode
    } catch (err) {
      setError(err.message)
      setLoading(false)
      toast.error(err.message || 'Failed to generate QR code')
      throw err
    }
  }

  /**
   * Check if QR can be generated client-side
   */
  const isSimpleQR = (type, options) => {
    // Client-side generation for simple cases
    // Server-side for: custom logos, advanced patterns, etc.
    return !options.logo && !options.pattern
  }

  /**
   * Generate QR code client-side
   */
  const generateClientSide = (type, data, options) => {
    return new Promise((resolve, reject) => {
      try {
        // Build QR content
        const qrContent = buildQRContent(type, data)
        
        // Create a temporary canvas
        const canvas = document.createElement('canvas')
        const size = options.size || 300
        
        // We'll use a temporary React component to render
        // This is a workaround - in production, you'd use qrcode library directly
        const qrOptions = {
          value: qrContent,
          size: size,
          level: options.errorCorrectionLevel || 'M',
          fgColor: options.fgColor || '#000000',
          bgColor: options.bgColor || '#FFFFFF',
          marginSize: options.margin || 4
        }

        // For now, we'll use the API for all cases in MVP
        // Full client-side implementation would require direct canvas manipulation
        reject(new Error('Use API for generation'))
      } catch (error) {
        reject(error)
      }
    })
  }

  /**
   * Build QR content string
   */
  const buildQRContent = (type, data) => {
    switch (type) {
      case 'url':
        return data.url
      case 'text':
        return data.text
      case 'wifi':
        return `WIFI:T:${data.encryption};S:${data.ssid};P:${data.password || ''};;`
      case 'email':
        const subject = data.subject ? `?subject=${encodeURIComponent(data.subject)}` : ''
        const body = data.body ? `${subject ? '&' : '?'}body=${encodeURIComponent(data.body)}` : ''
        return `mailto:${data.email}${subject}${body}`
      case 'sms':
        const message = data.message ? `?body=${encodeURIComponent(data.message)}` : ''
        return `sms:${data.phone}${message}`
      case 'geo':
        return `geo:${data.latitude},${data.longitude}`
      default:
        return JSON.stringify(data)
    }
  }

  /**
   * Save to history
   */
  const saveToHistory = (type, data, options, qrCode) => {
    try {
      // Create thumbnail (smaller version)
      const thumbnail = qrCode // In production, create a smaller version
      
      storage.saveToHistory({
        type,
        data,
        options,
        qrCode: thumbnail
      })
    } catch (error) {
      console.error('Failed to save to history:', error)
    }
  }

  return {
    generateQR,
    loading,
    error
  }
}

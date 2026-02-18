import { toast } from 'react-toastify'

export const useDownload = () => {
  /**
   * Download QR code as file
   * @param {string} dataUrl - Base64 data URL
   * @param {string} filename - File name
   * @param {string} format - File format (png, jpg, svg)
   */
  const download = (dataUrl, filename = 'qr-code', format = 'png') => {
    try {
      // Create a temporary link element
      const link = document.createElement('a')
      link.href = dataUrl
      link.download = `${filename}.${format}`
      
      // Trigger download
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      
      toast.success('QR code downloaded successfully!')
    } catch (error) {
      console.error('Download failed:', error)
      toast.error('Failed to download QR code')
    }
  }

  /**
   * Copy QR code to clipboard
   * @param {string} dataUrl - Base64 data URL
   */
  const copyToClipboard = async (dataUrl) => {
    try {
      // Convert data URL to blob
      const response = await fetch(dataUrl)
      const blob = await response.blob()
      
      // Copy to clipboard
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob })
      ])
      
      toast.success('QR code copied to clipboard!')
    } catch (error) {
      console.error('Copy failed:', error)
      toast.error('Failed to copy QR code. Try downloading instead.')
    }
  }

  /**
   * Share QR code (mobile)
   * @param {string} dataUrl - Base64 data URL
   * @param {string} filename - File name
   */
  const share = async (dataUrl, filename = 'qr-code') => {
    try {
      // Convert data URL to blob
      const response = await fetch(dataUrl)
      const blob = await response.blob()
      const file = new File([blob], `${filename}.png`, { type: 'image/png' })
      
      if (navigator.share) {
        await navigator.share({
          files: [file],
          title: 'QR Code',
          text: 'Check out this QR code'
        })
        toast.success('QR code shared successfully!')
      } else {
        toast.info('Sharing not supported on this device. Try downloading instead.')
      }
    } catch (error) {
      console.error('Share failed:', error)
      toast.error('Failed to share QR code')
    }
  }

  return {
    download,
    copyToClipboard,
    share
  }
}

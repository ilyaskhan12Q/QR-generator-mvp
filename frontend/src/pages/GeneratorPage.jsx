import { useState, useEffect } from 'react'
import { useParams, useSearchParams } from 'react-router-dom'
import { useQR } from '../context/QRContext'
import { useQRGenerator } from '../hooks/useQRGenerator'
import { useDownload } from '../hooks/useDownload'
import { motion } from 'framer-motion'
import { HiDownload, HiClipboard } from 'react-icons/hi'
import QRTypeSelector from '../components/QRTypeSelector'
import DynamicForm from '../components/DynamicForm'
import CustomizationPanel from '../components/CustomizationPanel'

const GeneratorPage = () => {
  const { type } = useParams()
  const [searchParams] = useSearchParams()
  const { qrType, setQrType, qrData, qrOptions, generatedQR } = useQR()
  const { generateQR } = useQRGenerator()
  const { downloadQR, copyToClipboard } = useDownload()
  const [step, setStep] = useState(1)

  useEffect(() => {
    const typeParam = type || searchParams.get('type')
    if (typeParam) {
      setQrType(typeParam)
      setStep(2)
    }
  }, [type, searchParams, setQrType])

  const handleGenerate = async () => {
    await generateQR()
  }

  const handleDownload = () => {
    if (generatedQR) {
      downloadQR(generatedQR, `qr-${qrType}-${Date.now()}.png`)
    }
  }

  const handleCopy = () => {
    if (generatedQR) {
      copyToClipboard(generatedQR)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            QR Code Generator
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400">
            Create your custom QR code in three simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            {step === 1 && <QRTypeSelector onSelect={() => setStep(2)} />}
            {step >= 2 && (
              <div className="glass-card p-6 rounded-2xl">
                <DynamicForm />
                <div className="mt-6 flex gap-3">
                  <button onClick={() => setStep(1)} className="btn-secondary flex-1">
                    Back
                  </button>
                  <button
                    onClick={() => { setStep(3); handleGenerate() }}
                    className="btn-primary flex-1"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}
            {step >= 3 && (
              <div className="glass-card p-6 rounded-2xl">
                <CustomizationPanel onUpdate={handleGenerate} />
              </div>
            )}
          </div>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="glass-card p-8 rounded-2xl">
              <h2 className="text-2xl font-bold mb-6">Preview</h2>
              <div className="bg-white dark:bg-gray-800 p-8 rounded-xl flex items-center justify-center min-h-[400px]">
                {generatedQR ? (
                  <img src={generatedQR} alt="QR Code" style={{ maxWidth: qrOptions.size }} />
                ) : (
                  <p className="text-gray-400">Your QR code will appear here</p>
                )}
              </div>
              {generatedQR && (
                <div className="mt-6 grid grid-cols-2 gap-3">
                  <button onClick={handleDownload} className="btn-primary flex items-center justify-center gap-2">
                    <HiDownload /> Download
                  </button>
                  <button onClick={handleCopy} className="btn-outline flex items-center justify-center gap-2">
                    <HiClipboard /> Copy
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default GeneratorPage
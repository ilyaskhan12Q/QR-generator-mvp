const AboutPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">About QR Generator</h1>
        
        <div className="glass-card p-8 rounded-2xl mb-8">
          <h2 className="text-2xl font-bold mb-4">What is a QR Code?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            QR (Quick Response) codes are two-dimensional barcodes that can store various types 
            of information. They can be scanned using smartphones and other devices to quickly 
            access websites, contact information, WiFi credentials, and more.
          </p>
        </div>

        <div className="glass-card p-8 rounded-2xl mb-8">
          <h2 className="text-2xl font-bold mb-4">Features</h2>
          <ul className="space-y-2 text-gray-600 dark:text-gray-400">
            <li>✓ Multiple QR code types (URL, WiFi, vCard, Email, SMS, Location, Events)</li>
            <li>✓ Fully customizable colors and sizes</li>
            <li>✓ High-quality output (PNG, SVG, PDF)</li>
            <li>✓ No registration required</li>
            <li>✓ Completely free to use</li>
            <li>✓ Privacy-focused (no data stored on servers)</li>
          </ul>
        </div>

        <div className="glass-card p-8 rounded-2xl">
          <h2 className="text-2xl font-bold mb-4">How to Use</h2>
          <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-400">
            <li>Select the type of QR code you want to create</li>
            <li>Enter the required information</li>
            <li>Customize the appearance (optional)</li>
            <li>Download your QR code</li>
          </ol>
        </div>
      </div>
    </div>
  )
}

export default AboutPage

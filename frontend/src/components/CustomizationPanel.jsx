import { useQR } from '../context/QRContext'

const CustomizationPanel = ({ onUpdate }) => {
  const { qrOptions, setQrOptions } = useQR()
  
  const handleChange = (key, value) => {
    setQrOptions({ ...qrOptions, [key]: value })
    onUpdate && onUpdate()
  }
  
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Size: {qrOptions.size}px</label>
        <input 
          type="range" 
          min="100" 
          max="1000" 
          value={qrOptions.size}
          onChange={(e) => handleChange('size', parseInt(e.target.value))}
          className="w-full"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2">Foreground Color</label>
        <input 
          type="color" 
          value={qrOptions.fgColor}
          onChange={(e) => handleChange('fgColor', e.target.value)}
          className="w-full h-10 rounded"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2">Background Color</label>
        <input 
          type="color" 
          value={qrOptions.bgColor}
          onChange={(e) => handleChange('bgColor', e.target.value)}
          className="w-full h-10 rounded"
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-2">Error Correction</label>
        <select 
          value={qrOptions.errorCorrectionLevel}
          onChange={(e) => handleChange('errorCorrectionLevel', e.target.value)}
          className="input-field"
        >
          <option value="L">Low (7%)</option>
          <option value="M">Medium (15%)</option>
          <option value="Q">Quartile (25%)</option>
          <option value="H">High (30%)</option>
        </select>
      </div>
      
      <button onClick={onUpdate} className="btn-primary w-full mt-4">
        Update Preview
      </button>
    </div>
  )
}

export default CustomizationPanel

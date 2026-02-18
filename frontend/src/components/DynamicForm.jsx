import { useQR } from '../context/QRContext'

const DynamicForm = () => {
  const { qrType, qrData, setQrData } = useQR()
  
  const handleChange = (e) => {
    setQrData({ ...qrData, [e.target.name]: e.target.value })
  }
  
  const renderForm = () => {
    switch(qrType) {
      case 'url':
        return <input name="url" placeholder="https://example.com" className="input-field" onChange={handleChange} value={qrData.url || ''} />
      case 'wifi':
        return (
          <>
            <input name="ssid" placeholder="Network Name" className="input-field mb-3" onChange={handleChange} value={qrData.ssid || ''} />
            <input name="password" type="password" placeholder="Password" className="input-field mb-3" onChange={handleChange} value={qrData.password || ''} />
            <select name="encryption" className="input-field" onChange={handleChange} value={qrData.encryption || 'WPA'}>
              <option value="WPA">WPA/WPA2</option>
              <option value="WEP">WEP</option>
              <option value="nopass">No Password</option>
            </select>
          </>
        )
      case 'vcard':
        return (
          <>
            <input name="firstName" placeholder="First Name" className="input-field mb-3" onChange={handleChange} value={qrData.firstName || ''} />
            <input name="lastName" placeholder="Last Name" className="input-field mb-3" onChange={handleChange} value={qrData.lastName || ''} />
            <input name="phone" placeholder="Phone" className="input-field mb-3" onChange={handleChange} value={qrData.phone || ''} />
            <input name="email" type="email" placeholder="Email" className="input-field" onChange={handleChange} value={qrData.email || ''} />
          </>
        )
      case 'email':
        return (
          <>
            <input name="to" type="email" placeholder="Email Address" className="input-field mb-3" onChange={handleChange} value={qrData.to || ''} />
            <input name="subject" placeholder="Subject" className="input-field mb-3" onChange={handleChange} value={qrData.subject || ''} />
            <textarea name="body" placeholder="Message" className="input-field" rows="4" onChange={handleChange} value={qrData.body || ''} />
          </>
        )
      default:
        return <input name="text" placeholder="Enter text" className="input-field" onChange={handleChange} value={qrData.text || ''} />
    }
  }
  
  return <div>{renderForm()}</div>
}

export default DynamicForm

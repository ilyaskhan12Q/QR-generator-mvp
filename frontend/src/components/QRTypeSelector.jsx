import { useQR } from '../context/QRContext'
import { HiQrCode, HiWifi } from 'react-icons/hi'
import { FiMail, FiUser, FiMapPin, FiCalendar, FiMessageSquare } from 'react-icons/fi'

const QRTypeSelector = ({ onSelect }) => {
  const { qrType, setQrType } = useQR()
  const types = [
    { id: 'url', icon: HiQrCode, label: 'URL', desc: 'Website link' },
    { id: 'wifi', icon: HiWifi, label: 'WiFi', desc: 'Network credentials' },
    { id: 'vcard', icon: FiUser, label: 'vCard', desc: 'Contact info' },
    { id: 'email', icon: FiMail, label: 'Email', desc: 'Email address' },
  ]
  
  return (
    <div className="glass-card p-6 rounded-2xl">
      <h2 className="text-2xl font-bold mb-6">Select Type</h2>
      <div className="grid grid-cols-2 gap-4">
        {types.map(t => (
          <button
            key={t.id}
            onClick={() => { setQrType(t.id); onSelect(); }}
            className={`p-4 rounded-xl ${qrType === t.id ? 'bg-primary-600 text-white' : 'bg-white dark:bg-gray-800'}`}
          >
            <t.icon className="w-8 h-8 mb-2" />
            <h3 className="font-semibold">{t.label}</h3>
          </button>
        ))}
      </div>
    </div>
  )
}

export default QRTypeSelector

import { FiLink, FiFileText, FiWifi, FiUser, FiMail, FiMessageSquare, FiMapPin, FiCalendar } from 'react-icons/fi'

export const QR_TYPES = [
  {
    id: 'url',
    name: 'URL / Link',
    description: 'Website link or any URL',
    icon: FiLink,
    color: 'from-blue-500 to-blue-600',
    fields: [
      { name: 'url', label: 'URL', type: 'url', placeholder: 'https://example.com', required: true }
    ]
  },
  {
    id: 'text',
    name: 'Plain Text',
    description: 'Any text content',
    icon: FiFileText,
    color: 'from-gray-500 to-gray-600',
    fields: [
      { name: 'text', label: 'Text Content', type: 'textarea', placeholder: 'Enter your text here...', required: true }
    ]
  },
  {
    id: 'wifi',
    name: 'WiFi',
    description: 'WiFi network credentials',
    icon: FiWifi,
    color: 'from-purple-500 to-purple-600',
    fields: [
      { name: 'ssid', label: 'Network Name (SSID)', type: 'text', placeholder: 'MyWiFi', required: true },
      { name: 'password', label: 'Password', type: 'password', placeholder: 'Password (leave empty for open network)' },
      { 
        name: 'encryption', 
        label: 'Encryption Type', 
        type: 'select', 
        required: true,
        options: [
          { value: 'WPA', label: 'WPA/WPA2' },
          { value: 'WEP', label: 'WEP' },
          { value: 'nopass', label: 'No Password' }
        ]
      }
    ]
  },
  {
    id: 'vcard',
    name: 'Contact (vCard)',
    description: 'Contact information',
    icon: FiUser,
    color: 'from-green-500 to-green-600',
    fields: [
      { name: 'firstName', label: 'First Name', type: 'text', placeholder: 'John', required: true },
      { name: 'lastName', label: 'Last Name', type: 'text', placeholder: 'Doe', required: true },
      { name: 'email', label: 'Email', type: 'email', placeholder: 'john@example.com' },
      { name: 'phone', label: 'Phone', type: 'tel', placeholder: '+1234567890' },
      { name: 'organization', label: 'Organization', type: 'text', placeholder: 'ACME Inc' },
      { name: 'title', label: 'Job Title', type: 'text', placeholder: 'CEO' },
      { name: 'website', label: 'Website', type: 'url', placeholder: 'https://example.com' },
      { name: 'address', label: 'Address', type: 'textarea', placeholder: '123 Main St, City, Country' }
    ]
  },
  {
    id: 'email',
    name: 'Email',
    description: 'Email address with subject',
    icon: FiMail,
    color: 'from-red-500 to-red-600',
    fields: [
      { name: 'email', label: 'Email Address', type: 'email', placeholder: 'contact@example.com', required: true },
      { name: 'subject', label: 'Subject', type: 'text', placeholder: 'Email subject' },
      { name: 'body', label: 'Message', type: 'textarea', placeholder: 'Email body content' }
    ]
  },
  {
    id: 'sms',
    name: 'SMS',
    description: 'Text message',
    icon: FiMessageSquare,
    color: 'from-yellow-500 to-yellow-600',
    fields: [
      { name: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+1234567890', required: true },
      { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Your message here' }
    ]
  },
  {
    id: 'geo',
    name: 'Location',
    description: 'Geographic coordinates',
    icon: FiMapPin,
    color: 'from-teal-500 to-teal-600',
    fields: [
      { name: 'latitude', label: 'Latitude', type: 'number', placeholder: '37.7749', required: true, step: 'any' },
      { name: 'longitude', label: 'Longitude', type: 'number', placeholder: '-122.4194', required: true, step: 'any' }
    ]
  },
  {
    id: 'event',
    name: 'Event',
    description: 'Calendar event',
    icon: FiCalendar,
    color: 'from-pink-500 to-pink-600',
    fields: [
      { name: 'title', label: 'Event Title', type: 'text', placeholder: 'Team Meeting', required: true },
      { name: 'startDate', label: 'Start Date & Time', type: 'datetime-local', required: true },
      { name: 'endDate', label: 'End Date & Time', type: 'datetime-local' },
      { name: 'location', label: 'Location', type: 'text', placeholder: 'Conference Room A' },
      { name: 'description', label: 'Description', type: 'textarea', placeholder: 'Event details' }
    ]
  }
]

export const getQRTypeById = (id) => {
  return QR_TYPES.find(type => type.id === id)
}

export const ERROR_CORRECTION_LEVELS = [
  { value: 'L', label: 'Low (7%)', description: 'Good for clean environments' },
  { value: 'M', label: 'Medium (15%)', description: 'Recommended for most uses' },
  { value: 'Q', label: 'Quartile (25%)', description: 'Good for industrial environments' },
  { value: 'H', label: 'High (30%)', description: 'Maximum error correction' }
]

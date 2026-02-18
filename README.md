# 🎯 QR Code Generator - Full Stack Application

A modern, feature-rich QR code generator built with React and Node.js. Create beautiful, customizable QR codes for URLs, WiFi, vCards, and more.

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)

## ✨ Features

### Phase 1 (MVP) - ✅ IMPLEMENTED
- **Multiple QR Types:** URL, WiFi, vCard, Email, SMS, Geo-location, Calendar Events
- **Customization:** Colors, sizes, error correction levels
- **Live Preview:** Real-time QR code generation
- **Download:** High-quality PNG export
- **History:** Save and manage previously generated QR codes
- **Dark Mode:** Beautiful dark theme with auto-detection
- **Responsive:** Works perfectly on desktop and mobile
- **No Registration:** Completely free, no sign-up required

### Phase 2 (Coming Soon)
- Logo/Image overlay
- Advanced patterns and styles
- SVG and PDF export
- Bulk QR code generation
- QR code templates

### Phase 3 (Future)
- User accounts and cloud storage
- QR code analytics and tracking
- Dynamic QR codes
- Password protection

## 🏗️ Architecture

```
qr-generator-mvp/
├── backend/              # Node.js/Express API
│   ├── controllers/      # Request handlers
│   ├── routes/          # API endpoints
│   ├── services/        # Business logic
│   ├── middlewares/     # Custom middleware
│   ├── utils/           # Helper functions
│   └── server.js        # Entry point
│
└── frontend/            # React application
    ├── src/
    │   ├── components/  # Reusable UI components
    │   ├── pages/       # Page components
    │   ├── context/     # React Context providers
    │   ├── hooks/       # Custom hooks
    │   └── utils/       # Utility functions
    └── public/          # Static assets
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### 1. Clone the Repository

```bash
git clone <repository-url>
cd qr-generator-mvp
```

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

Backend will run on `http://localhost:3001`

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm run dev
```

Frontend will run on `http://localhost:5173`

### 4. Access the Application

Open your browser and navigate to:
```
http://localhost:5173
```

## 📋 Environment Variables

### Backend `.env`
```env
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend `.env`
```env
VITE_API_URL=http://localhost:3001/api
```

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime environment |
| Express.js | Web framework |
| qrcode | QR code generation |
| sharp | Image processing |
| helmet | Security headers |
| express-rate-limit | Rate limiting |

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI library |
| Vite | Build tool |
| Tailwind CSS | Styling |
| React Router | Routing |
| Framer Motion | Animations |
| Axios | HTTP client |
| React Toastify | Notifications |

## 📡 API Endpoints

### Generate QR Code
```http
POST /api/qr/generate
Content-Type: application/json

{
  "type": "url",
  "data": {
    "url": "https://example.com"
  },
  "options": {
    "size": 300,
    "fgColor": "#000000",
    "bgColor": "#FFFFFF",
    "errorCorrectionLevel": "M"
  }
}
```

### Response
```json
{
  "success": true,
  "data": {
    "qrCode": "data:image/png;base64,...",
    "format": "png",
    "type": "url",
    "size": 300
  }
}
```

See [Backend README](./backend/README.md) for complete API documentation.

## 🎨 Supported QR Types

1. **URL** - Website links
2. **WiFi** - Network credentials
3. **vCard** - Contact information
4. **Email** - Email address with subject/body
5. **SMS** - Phone number with message
6. **Geo** - Geographic coordinates
7. **Event** - Calendar events
8. **Text** - Plain text

## 🖥️ Usage Examples

### Generate URL QR Code
```javascript
// Frontend
const { generateQR } = useQRGenerator()

await generateQR({
  url: 'https://example.com'
}, {
  size: 500,
  fgColor: '#1E40AF',
  bgColor: '#FFFFFF'
})
```

### Generate WiFi QR Code
```javascript
await generateQR({
  ssid: 'MyNetwork',
  password: 'SecurePassword123',
  encryption: 'WPA'
})
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm test
```

### Frontend Tests
```bash
cd frontend
npm test
```

## 📦 Production Build

### Backend
```bash
cd backend
npm start
```

### Frontend
```bash
cd frontend
npm run build
npm run preview
```

## 🚀 Deployment

### Recommended Setup
- **Frontend:** Vercel or Netlify
- **Backend:** Railway, Render, or Heroku

### Vercel (Frontend)
```bash
cd frontend
npm run build
vercel deploy
```

### Railway (Backend)
```bash
cd backend
# Connect GitHub repo to Railway
# Set environment variables in Railway dashboard
```

## 🔒 Security Features

- Helmet.js security headers
- Rate limiting (100 requests per 15 min)
- Input validation on all endpoints
- CORS configuration
- No sensitive data logging
- Automatic file cleanup

## 📊 Performance

- Fast QR generation (<100ms client-side)
- Optimized image processing
- Code splitting and lazy loading
- Minimal bundle size
- Efficient caching

## 🎯 Roadmap

### v1.1 (Next)
- [ ] Logo upload feature
- [ ] Pattern customization
- [ ] SVG export
- [ ] Bulk generation

### v1.2
- [ ] User authentication
- [ ] Cloud storage
- [ ] QR templates
- [ ] Mobile app (React Native)

### v2.0
- [ ] Analytics dashboard
- [ ] Dynamic QR codes
- [ ] Team collaboration
- [ ] White-label solution

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Authors

- Your Name

## 🙏 Acknowledgments

- qrcode library for QR generation
- Tailwind CSS for styling system
- React team for amazing framework
- All contributors

## 📞 Support

For issues and questions:
- GitHub Issues: [Create an issue](https://github.com/...)
- Email: support@qrgenerator.com

## 📈 Project Status

**Current Version:** 1.0.0 (MVP)  
**Status:** ✅ Production Ready  
**Last Updated:** February 2026

---

Made with ❤️ by QR Generator Team

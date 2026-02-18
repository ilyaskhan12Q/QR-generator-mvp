# 🎨 QR Code Generator - Modern Full-Stack Application

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.2.0-61dafb.svg)

**Create beautiful, customizable QR codes instantly**

[Features](#-features) • [Quick Start](#-quick-start) • [Documentation](#-documentation) • [Demo](#-demo)

</div>

---

## 📸 Screenshots

*Beautiful dark mode interface with gradient accents*
- Responsive design that works on all devices
- Real-time preview as you type
- 8 different QR code types supported

---

## ✨ Features

### 🎯 QR Code Types
- **URL/Link** - Website links
- **Plain Text** - Any text content
- **WiFi** - Network credentials
- **vCard** - Contact information
- **Email** - Email with subject & body
- **SMS** - Text message
- **Geo Location** - GPS coordinates
- **Calendar Event** - iCal events

### 🎨 Customization
- ✅ Custom colors (foreground & background)
- ✅ Adjustable size (100-2000px)
- ✅ Error correction levels (L, M, Q, H)
- ✅ Margin/quiet zone control
- ✅ Real-time preview

### 🌙 User Experience
- ✅ Dark/Light theme toggle
- ✅ Fully responsive design
- ✅ Mobile-friendly interface
- ✅ Generation history (50 items)
- ✅ Download as PNG, SVG, JPG
- ✅ Copy to clipboard
- ✅ Share on mobile

### 🔒 Backend Features
- ✅ Rate limiting (100 req/15min)
- ✅ Input validation
- ✅ Error handling
- ✅ CORS protection
- ✅ Production-ready

---

## 🚀 Quick Start

### Prerequisites
- Node.js 20+ installed
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd qr-generator-mvp

# Install backend dependencies
cd backend
npm install
cp .env.example .env

# Install frontend dependencies
cd ../frontend
npm install
```

### Run Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server runs on: http://localhost:3001

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
App runs on: http://localhost:5173

---

## 📁 Project Structure

```
qr-generator-mvp/
├── backend/                 # Node.js + Express API
│   ├── controllers/         # Request handlers
│   ├── middlewares/         # Express middlewares
│   ├── routes/             # API routes
│   ├── services/           # Business logic
│   └── server.js           # Entry point
│
├── frontend/               # React + Vite application
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── context/       # Context providers
│   │   ├── hooks/         # Custom hooks
│   │   └── utils/         # Utilities
│   └── index.html         # HTML template
│
└── docs/                   # Documentation
```

---

## 🎨 Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **qrcode** - QR generation
- **helmet** - Security
- **cors** - CORS handling
- **express-rate-limit** - Rate limiting

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Router** - Routing
- **Axios** - HTTP client
- **React Color** - Color picker
- **React Toastify** - Notifications

---

## 📚 Documentation

- **[Setup Guide](./SETUP_GUIDE.md)** - Detailed installation instructions
- **[API Documentation](./backend/README.md)** - Complete API reference
- **[Architecture](./architecture-documentation.md)** - Technical architecture
- **[Project Summary](./PROJECT_SUMMARY.md)** - Features & implementation

---

## 🎯 Usage Examples

### Generate a URL QR Code

```javascript
POST /api/qr/generate
{
  "type": "url",
  "data": {
    "url": "https://example.com"
  },
  "options": {
    "size": 500,
    "fgColor": "#0000FF",
    "bgColor": "#FFFFFF",
    "errorCorrectionLevel": "H"
  }
}
```

### Generate a WiFi QR Code

```javascript
{
  "type": "wifi",
  "data": {
    "ssid": "MyNetwork",
    "password": "SecurePass123",
    "encryption": "WPA"
  }
}
```

### Generate a vCard

```javascript
{
  "type": "vcard",
  "data": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "organization": "ACME Inc"
  }
}
```

---

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
vercel --prod
```

### Backend (Railway)
```bash
cd backend
railway login
railway up
```

### Environment Variables

**Backend (.env):**
```env
PORT=3001
NODE_ENV=production
CORS_ORIGIN=https://your-frontend.vercel.app
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

**Frontend (.env):**
```env
VITE_API_URL=https://your-backend.railway.app/api
```

---

## 🧪 Testing

### Test Backend Health
```bash
curl http://localhost:3001/api/health
```

### Test QR Generation
```bash
curl -X POST http://localhost:3001/api/qr/generate \
  -H "Content-Type: application/json" \
  -d '{"type":"url","data":{"url":"https://example.com"}}'
```

---

## 🎨 Customization

### Theme Colors
Edit `frontend/tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#3B82F6', // Change primary color
  },
  secondary: {
    500: '#8B5CF6', // Change secondary color
  }
}
```

### Add New QR Type
1. Add type to `frontend/src/utils/qrTypes.js`
2. Add validation in `backend/controllers/qr.controller.js`
3. Add generation logic in `backend/services/qr.service.js`

---

## 📊 Performance

- **QR Generation:** <500ms (simple), <2s (complex)
- **Frontend Build:** <10s
- **Lighthouse Score:** 95+ (Performance, Accessibility, Best Practices)
- **Bundle Size:** <300KB (gzipped)

---

## 🔐 Security

- ✅ Rate limiting on all endpoints
- ✅ Input validation & sanitization
- ✅ CORS protection
- ✅ Helmet.js security headers
- ✅ Environment variable protection
- ✅ No sensitive data logging

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 🐛 Bug Reports

Found a bug? Please open an issue with:
- Description of the bug
- Steps to reproduce
- Expected behavior
- Screenshots (if applicable)
- Environment (OS, browser, Node version)

---

## 📝 Roadmap

### Phase 2 (Planned)
- [ ] Logo upload & placement
- [ ] Advanced pattern styles
- [ ] Bulk QR generation
- [ ] QR code templates
- [ ] QR code decoder

### Phase 3 (Future)
- [ ] User accounts
- [ ] Cloud storage
- [ ] Analytics dashboard
- [ ] Dynamic QR codes
- [ ] API access tiers

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- QR Code generation powered by [qrcode](https://github.com/soldair/node-qrcode)
- UI components styled with [Tailwind CSS](https://tailwindcss.com)
- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- Animations with [Framer Motion](https://www.framer.com/motion/)

---

## 📞 Support

Need help?
- 📧 Email: support@qr-generator.com
- 💬 Discord: [Join our community](#)
- 📖 Documentation: [Read the docs](#documentation)
- 🐛 Issues: [GitHub Issues](#)

---

## ⭐ Show Your Support

Give a ⭐️ if this project helped you!

---

<div align="center">

**Made with ❤️ using React, Node.js, and Tailwind CSS**

[↑ Back to Top](#-qr-code-generator---modern-full-stack-application)

</div>

# QR Code Generator - Frontend

Modern React-based frontend for generating and customizing QR codes.

## 🚀 Tech Stack

- **React 18.2+** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **Framer Motion** - Animations
- **React Icons** - Icon library
- **React Toastify** - Toast notifications
- **Axios** - HTTP client
- **qrcode.react** - QR code generation

## 📦 Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Create environment file:**
```bash
cp .env.example .env
```

3. **Configure API URL in `.env`:**
```env
VITE_API_URL=http://localhost:3001/api
```

## 🏃 Running the App

**Development mode:**
```bash
npm run dev
```
Opens at `http://localhost:5173`

**Production build:**
```bash
npm run build
npm run preview
```

## 📁 Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── QRTypeSelector.jsx
│   │   ├── DynamicForm.jsx
│   │   └── CustomizationPanel.jsx
│   ├── pages/           # Page components
│   │   ├── HomePage.jsx
│   │   ├── GeneratorPage.jsx
│   │   ├── HistoryPage.jsx
│   │   └── AboutPage.jsx
│   ├── context/         # React Context providers
│   │   ├── QRContext.jsx
│   │   ├── ThemeContext.jsx
│   │   └── HistoryContext.jsx
│   ├── hooks/           # Custom React hooks
│   │   ├── useQRGenerator.js
│   │   └── useDownload.js
│   ├── utils/           # Utility functions
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── package.json         # Dependencies
```

## 🎨 Features

### Implemented (MVP)
- ✅ Multiple QR code types (URL, WiFi, vCard, Email, SMS, Geo, Event)
- ✅ Real-time preview
- ✅ Color customization
- ✅ Size adjustment
- ✅ Error correction levels
- ✅ Download as PNG
- ✅ History management (localStorage)
- ✅ Dark mode
- ✅ Responsive design
- ✅ Smooth animations

### Coming Soon
- 🔜 Logo upload
- 🔜 Pattern styles
- 🔜 SVG/PDF export
- 🔜 Batch generation
- 🔜 Templates

## 🧩 Key Components

### Context Providers

**QRContext** - Manages QR generation state
```jsx
const { qrType, qrData, qrOptions, generatedQR } = useQR()
```

**ThemeContext** - Manages dark/light theme
```jsx
const { theme, toggleTheme, isDark } = useTheme()
```

**HistoryContext** - Manages generation history
```jsx
const { history, addToHistory, clearHistory } = useHistory()
```

### Custom Hooks

**useQRGenerator** - Generate QR codes
```jsx
const { generateQR, isGenerating, error } = useQRGenerator()
```

**useDownload** - Download QR codes
```jsx
const { downloadQR, copyToClipboard } = useDownload()
```

## 🎨 Styling

The app uses Tailwind CSS with custom configurations:

- **Color Palette:**
  - Primary: Blue (#3B82F6)
  - Secondary: Purple (#8B5CF6)
  - Accent: Teal (#14B8A6)

- **Custom Classes:**
  - `glass-card` - Glassmorphism effect
  - `gradient-text` - Gradient text
  - `btn-primary` - Primary button
  - `btn-secondary` - Secondary button
  - `input-field` - Form input

## 📱 Pages

### Home Page
- Hero section with CTA
- Feature highlights
- Quick type selection

### Generator Page
- 3-step wizard (Type → Data → Customize)
- Live preview
- Download options

### History Page
- Grid of previously generated QR codes
- Download and delete options
- Pagination (future)

### About Page
- Information about QR codes
- Feature list
- How to use guide

## 🌙 Dark Mode

Automatic dark mode support with:
- System preference detection
- Manual toggle
- Persisted in localStorage

## 💾 Local Storage

Data stored locally:
- `qr_history` - Generation history (max 50 items)
- `theme` - Theme preference
- `user_prefs` - User preferences (future)

## 🔧 Configuration

### Vite Proxy
API requests are proxied in development:
```js
proxy: {
  '/api': {
    target: 'http://localhost:3001',
    changeOrigin: true,
  }
}
```

### Environment Variables
```env
VITE_API_URL=http://localhost:3001/api
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy dist/ folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy dist/ folder to Netlify
```

Configure environment variables in hosting platform.

## 📊 Performance

- Lazy loading for routes
- Code splitting
- Optimized images
- Minimal bundle size

## 🧪 Testing

```bash
npm run test
```

## 📝 License

MIT

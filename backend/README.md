# QR Generator Backend API

Backend API service for the QR Code Generator application.

## Tech Stack

- **Node.js** (v20+)
- **Express.js** - Web framework
- **qrcode** - QR code generation
- **helmet** - Security headers
- **cors** - Cross-origin resource sharing
- **express-rate-limit** - API rate limiting

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Environment variables:
- `PORT` - Server port (default: 3001)
- `NODE_ENV` - Environment (development/production)
- `CORS_ORIGIN` - Allowed frontend origin
- `RATE_LIMIT_WINDOW_MS` - Rate limit window in milliseconds
- `RATE_LIMIT_MAX_REQUESTS` - Max requests per window

### 3. Run Development Server

```bash
npm run dev
```

Server will start on `http://localhost:3001`

### 4. Run Production Server

```bash
npm start
```

## API Endpoints

### Health Check
```
GET /api/health
```

Response:
```json
{
  "status": "OK",
  "timestamp": "2024-02-16T10:00:00.000Z",
  "uptime": 123.45,
  "environment": "development"
}
```

### Generate QR Code
```
POST /api/qr/generate
```

Request body:
```json
{
  "type": "url",
  "data": {
    "url": "https://example.com"
  },
  "options": {
    "size": 300,
    "fgColor": "#000000",
    "bgColor": "#FFFFFF",
    "errorCorrectionLevel": "M",
    "margin": 4
  }
}
```

Response:
```json
{
  "success": true,
  "data": {
    "qrCode": "data:image/png;base64,...",
    "type": "url",
    "format": "png",
    "size": 300,
    "errorCorrectionLevel": "M"
  }
}
```

## Supported QR Types

### 1. URL
```json
{
  "type": "url",
  "data": {
    "url": "https://example.com"
  }
}
```

### 2. Text
```json
{
  "type": "text",
  "data": {
    "text": "Hello World"
  }
}
```

### 3. WiFi
```json
{
  "type": "wifi",
  "data": {
    "ssid": "MyNetwork",
    "password": "MyPassword123",
    "encryption": "WPA"
  }
}
```
Encryption types: `WPA`, `WEP`, `nopass`

### 4. vCard (Contact)
```json
{
  "type": "vcard",
  "data": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "organization": "ACME Inc",
    "title": "CEO",
    "website": "https://example.com",
    "address": "123 Main St, City, Country"
  }
}
```

### 5. Email
```json
{
  "type": "email",
  "data": {
    "email": "contact@example.com",
    "subject": "Hello",
    "body": "Message here"
  }
}
```

### 6. SMS
```json
{
  "type": "sms",
  "data": {
    "phone": "+1234567890",
    "message": "Hello"
  }
}
```

### 7. Geo Location
```json
{
  "type": "geo",
  "data": {
    "latitude": 37.7749,
    "longitude": -122.4194
  }
}
```

### 8. Calendar Event
```json
{
  "type": "event",
  "data": {
    "title": "Team Meeting",
    "startDate": "2024-02-20T10:00:00",
    "endDate": "2024-02-20T11:00:00",
    "description": "Quarterly review",
    "location": "Conference Room A"
  }
}
```

## QR Code Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `size` | number | 300 | QR code size (100-2000) |
| `fgColor` | string | #000000 | Foreground color (hex) |
| `bgColor` | string | #FFFFFF | Background color (hex) |
| `errorCorrectionLevel` | string | M | L, M, Q, or H |
| `margin` | number | 4 | Quiet zone margin |

## Error Handling

All errors return a consistent format:

```json
{
  "error": "ErrorType",
  "message": "Human-readable error message"
}
```

HTTP Status Codes:
- `200` - Success
- `400` - Bad Request (validation error)
- `429` - Too Many Requests (rate limit exceeded)
- `500` - Internal Server Error

## Rate Limiting

- **Window**: 15 minutes
- **Max Requests**: 100 per window
- **Headers**: Returns `RateLimit-*` headers

## Project Structure

```
backend/
├── config/           # Configuration files
├── controllers/      # Route controllers
├── middlewares/      # Express middlewares
├── routes/           # API routes
├── services/         # Business logic
├── utils/            # Utility functions
├── server.js         # Entry point
├── package.json      # Dependencies
└── .env.example      # Environment template
```

## Development

### Code Style
- ES6+ modules
- Async/await for asynchronous operations
- Consistent error handling

### Testing
```bash
npm test
```

## Deployment

### Railway/Render
1. Connect GitHub repository
2. Set environment variables
3. Deploy

### Docker (Optional)
```bash
docker build -t qr-generator-backend .
docker run -p 3001:3001 qr-generator-backend
```

## License

MIT

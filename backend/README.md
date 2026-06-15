# Northern Pakistan Tourism Backend API

Backend API for Northern Pakistan Tourism Booking Platform.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

3. Configure environment variables in `.env`

4. Start development server:
```bash
npm run dev
```

5. Start production server:
```bash
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password
- `POST /api/auth/verify-email` - Verify email address

### Users
- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update user profile (Protected)
- `POST /api/users/upload-document` - Upload document (Protected)

### Destinations
- `GET /api/destinations` - Get all destinations
- `GET /api/destinations/:slug` - Get destination by slug
- `GET /api/destinations/:slug/weather` - Get weather for destination

### Search
- `GET /api/search` - Search hotels/transport

### Chatbot
- `POST /api/chatbot/message` - Send chatbot message

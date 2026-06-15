# Running Instructions - Northern Pakistan Tours Platform

## Prerequisites

Before running this application, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn** or **pnpm**
- A modern web browser (Chrome, Firefox, Safari, or Edge)

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

Or if you're using yarn:
```bash
yarn install
```

Or if you're using pnpm:
```bash
pnpm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory by copying the example file:

```bash
cp .env.example .env
```

Then edit the `.env` file with your actual API keys:

```env
# Backend API Configuration
VITE_API_BASE_URL=http://localhost:5000/api

# Google Maps API
VITE_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

# OpenWeather API
VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here

# Stripe (for payments)
VITE_STRIPE_PUBLIC_KEY=your_stripe_public_key_here

# Application Settings
VITE_APP_NAME=Northern Pakistan Tours
VITE_APP_URL=http://localhost:3000
```

**Note:** The application will run without these API keys, but some features (maps, weather, payments) will show mock data until you add real keys.

### 3. Run the Development Server

```bash
npm run dev
```

Or with yarn:
```bash
yarn dev
```

Or with pnpm:
```bash
pnpm dev
```

The application will automatically open in your browser at `http://localhost:3000`

### 4. Build for Production

To create a production-ready build:

```bash
npm run build
```

This will generate optimized files in the `dist` folder.

### 5. Preview Production Build

To preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
northern-pakistan-tours/
├── public/                 # Static assets
│   └── vite.svg           # Favicon
├── src/
│   └── main.tsx           # Application entry point
├── components/            # React components
│   ├── auth/             # Authentication pages
│   ├── booking/          # Booking pages
│   ├── dashboards/       # User dashboards
│   ├── destinations/     # Destination pages
│   ├── pages/            # Static pages (About, Help, Privacy)
│   ├── partner/          # Partner verification
│   ├── profile/          # User profile
│   ├── search/           # Search functionality
│   ├── ui/               # Reusable UI components (shadcn)
│   ├── admin/            # Admin analytics
│   ├── complaint/        # Complaint system
│   ├── Header.tsx        # Navigation header
│   ├── Footer.tsx        # Footer component
│   ├── HomePage.tsx      # Landing page
│   └── ChatBot.tsx       # Help chatbot
├── styles/
│   └── globals.css       # Global styles and Tailwind configuration
├── utils/
│   └── mockData.ts       # Mock data for development
├── App.tsx               # Main app component with routing
├── index.html            # HTML entry point
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── vite.config.ts        # Vite configuration
└── .env.example          # Environment variables template
```

## Available Pages

The platform includes 25 complete pages:

### Public Pages
1. **Home Page** (`/`) - Landing page with featured destinations
2. **Search Page** (`/search`) - Search and filter accommodations/transport
3. **Destination Pages** (`/destination/:name`) - Individual destination details
4. **About Page** (`/about`) - About the platform
5. **Help Page** (`/help`) - Help and FAQs
6. **Privacy Page** (`/privacy`) - Privacy policy

### Authentication
7. **Login Page** (`/login`)
8. **Signup Page** (`/signup`)
9. **Forgot Password** (`/forgot-password`)
10. **Email Verification** (`/verify-email`)

### User Features
11. **Traveler Dashboard** (`/dashboard/traveler`)
12. **Booking Page** (`/booking/:id`)
13. **Booking Confirmation** (`/booking-confirmation`)
14. **Profile Page** (`/profile`)
15. **Complaint Detail** (`/complaint/:id`)

### Partner Features
16. **Hotel Partner Dashboard** (`/dashboard/hotel`)
17. **Transport Partner Dashboard** (`/dashboard/transport`)
18. **Partner Verification** (`/partner-verification`)

### Admin Features
19. **Admin Dashboard** (`/dashboard/admin`)
20. **Analytics & Reports** (`/admin/analytics`)

## Features Overview

### For Travelers
- Search and book accommodations and transport
- Real-time weather information for destinations
- Google Maps integration for locations
- Review and rating system
- Booking history and management
- GPS-tagged complaint system
- Bilingual support (English/Urdu)

### For Hotel Partners
- Room management (add, edit, delete)
- Booking management
- Earnings tracking
- Guest reviews

### For Transport Partners
- Vehicle management
- Package creation
- Booking management
- Revenue tracking

### For Admins
- Partner approval system
- Analytics and reports
- User management
- Complaint resolution
- Platform statistics

## Backend Integration

This frontend is designed to work with a Node.js backend. To connect to your backend:

1. Set the `VITE_API_BASE_URL` in your `.env` file to your backend URL
2. Ensure your backend has the following endpoints:

```
Authentication:
- POST /api/auth/register
- POST /api/auth/login
- POST /api/auth/verify-email
- POST /api/auth/forgot-password
- POST /api/auth/reset-password

Users:
- GET /api/users/profile
- PUT /api/users/profile
- POST /api/users/upload-document

Destinations:
- GET /api/destinations
- GET /api/destinations/:id

Accommodations:
- GET /api/accommodations
- GET /api/accommodations/:id
- POST /api/accommodations (Partner only)
- PUT /api/accommodations/:id (Partner only)

Transport:
- GET /api/transport
- GET /api/transport/:id
- POST /api/transport (Partner only)
- PUT /api/transport/:id (Partner only)

Bookings:
- GET /api/bookings
- POST /api/bookings
- GET /api/bookings/:id
- PUT /api/bookings/:id/cancel

Reviews:
- GET /api/reviews/:entityId
- POST /api/reviews

Complaints:
- GET /api/complaints
- POST /api/complaints
- GET /api/complaints/:id
- PUT /api/complaints/:id

Admin:
- GET /api/admin/partners/pending
- PUT /api/admin/partners/:id/approve
- GET /api/admin/analytics
```

## External API Setup

### Google Maps API
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project
3. Enable "Maps JavaScript API" and "Places API"
4. Create credentials (API Key)
5. Add the key to your `.env` file as `VITE_GOOGLE_MAPS_API_KEY`

### OpenWeather API
1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your free API key
3. Add it to your `.env` file as `VITE_OPENWEATHER_API_KEY`

### Stripe Payments
1. Create an account at [Stripe](https://stripe.com)
2. Get your publishable key from the dashboard
3. Add it to your `.env` file as `VITE_STRIPE_PUBLIC_KEY`

## Troubleshooting

### Port already in use
If port 3000 is already in use, you can change it in `vite.config.ts`:

```typescript
server: {
  port: 3001, // Change to any available port
  open: true,
}
```

### Module not found errors
Try deleting `node_modules` and reinstalling:

```bash
rm -rf node_modules package-lock.json
npm install
```

### TypeScript errors
Make sure you're using TypeScript 5.x:

```bash
npm install -D typescript@^5.5.3
```

### Build errors
Clear the Vite cache and try again:

```bash
rm -rf node_modules/.vite
npm run build
```

## Development Tips

1. **Mock Data**: The app uses mock data from `utils/mockData.ts` for development. Replace with real API calls when backend is ready.

2. **Authentication**: Currently uses localStorage for auth tokens. The auth flow is ready for JWT token integration.

3. **File Uploads**: Document upload functionality is in place but requires backend endpoints for CNIC/passport verification.

4. **Responsive Design**: All pages are fully responsive and work on mobile, tablet, and desktop.

5. **Bilingual Support**: Components have structure for English/Urdu, implement translation logic as needed.

## Support

For questions or issues:
- Check the `/TROUBLESHOOTING.md` file
- Review the `/API_INTEGRATION.md` for backend integration details
- See `/FEATURES.md` for detailed feature documentation

## License

This project is proprietary software for Northern Pakistan Tours platform.

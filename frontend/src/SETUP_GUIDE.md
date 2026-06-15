# Northern Pakistan Tourism Platform - Setup Guide

## 🎯 Project Overview

A comprehensive, full-stack tourism booking platform for Northern Pakistan featuring:
- **Multi-role authentication** (Traveler, Hotel Partner, Transport Partner, Admin)
- **Real-time bookings** for hotels, transport, and tour packages
- **Bilingual support** (English/Urdu)
- **GPS-enabled complaint system**
- **Admin panel** for partner approvals and complaint management
- **Partner dashboards** for managing inventory and bookings
- **Secure document uploads** for CNIC/Passport
- **Interactive maps** and real-time weather data
- **Review system** for verified travelers

## 🚀 Quick Start

### Demo Accounts

You can test different user roles with these demo credentials:

- **Traveler**: `traveler@test.com` / any password
- **Hotel Partner**: `hotel@test.com` / any password
- **Transport Partner**: `transport@test.com` / any password
- **Admin**: `admin@test.com` / any password

> Note: These are mock accounts for testing. Replace with real authentication when connecting to your backend.

### Current Features (Frontend Only)

All features are implemented with mock data:
1. ✅ User registration with password validation
2. ✅ Login/logout functionality
3. ✅ Destination pages (Naran, Hunza, Skardu) with maps and weather
4. ✅ Search & filter hotels/transport
5. ✅ Booking flow with document upload
6. ✅ GPS-enabled complaint form
7. ✅ Role-specific dashboards
8. ✅ Bilingual UI (English/Urdu toggle)
9. ✅ Responsive design (mobile & desktop)
10. ✅ Interactive chatbot with FAQ

## 📁 Project Structure

```
/
├── App.tsx                          # Main app with routing & auth
├── components/
│   ├── Header.tsx                   # Navigation with language toggle
│   ├── Footer.tsx                   # Footer with emergency contacts
│   ├── HomePage.tsx                 # Landing page
│   ├── ChatBot.tsx                  # FAQ chatbot
│   ├── ComplaintForm.tsx            # GPS complaint submission
│   ├── auth/
│   │   ├── LoginPage.tsx           # Login form
│   │   ├── SignupPage.tsx          # Registration with role selection
│   │   └── ForgotPasswordPage.tsx  # Password reset
│   ├── destinations/
│   │   └── DestinationPage.tsx     # Destination info, maps, weather
│   ├── search/
│   │   └── SearchPage.tsx          # Search & filter results
│   ├── booking/
│   │   └── BookingPage.tsx         # Multi-step booking process
│   └── dashboards/
│       ├── TravelerDashboard.tsx   # User bookings & reviews
│       ├── HotelPartnerDashboard.tsx   # Hotel inventory management
│       ├── TransportPartnerDashboard.tsx  # Vehicle management
│       └── AdminDashboard.tsx      # Partner approvals & analytics
├── styles/
│   └── globals.css                 # Tailwind & custom styles
└── API_INTEGRATION.md              # Backend integration guide
```

## 🔌 Connecting Your Backend

This frontend is ready to connect to your custom backend. See `API_INTEGRATION.md` for:

### Required Backend Services

1. **Authentication API**
   - JWT-based user authentication
   - Role-based access control
   - Password reset via email

2. **Database (MongoDB)**
   - Users collection
   - Hotels collection
   - Transport collection
   - Bookings collection
   - Complaints collection

3. **File Storage**
   - CNIC/Passport uploads
   - Hotel/vehicle images
   - Complaint photos

4. **External APIs**
   - Google Maps API (for embedded maps)
   - OpenWeather API (for real-time weather)
   - Stripe (for payment processing)
   - Nodemailer (for email notifications)

### API Integration Points

Update these files to connect to your backend:

1. **App.tsx** - Lines 43-75
   ```typescript
   const login = async (email: string, password: string) => {
     // TODO: Replace with your API endpoint
     const response = await fetch('YOUR_API/auth/login', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({ email, password })
     });
     // Handle response...
   };
   ```

2. **DestinationPage.tsx** - Lines 89-100
   ```typescript
   // Connect to OpenWeather API
   const weatherResponse = await fetch(
     `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}`
   );
   ```

3. **SearchPage.tsx** - Lines 50-75
   ```typescript
   // Fetch search results from your backend
   const results = await fetch(
     `YOUR_API/search?destination=${destination}&type=${type}`
   );
   ```

4. **BookingPage.tsx** - Lines 88-105
   ```typescript
   // Submit booking to your backend
   const booking = await fetch('YOUR_API/bookings', {
     method: 'POST',
     body: JSON.stringify(bookingData)
   });
   ```

5. **ComplaintForm.tsx** - Lines 77-95
   ```typescript
   // Submit complaint with GPS location
   const complaint = await fetch('YOUR_API/complaints', {
     method: 'POST',
     body: JSON.stringify({ ...complaint, location })
   });
   ```

## 🎨 Customization

### Destinations

Add or modify destinations in `/components/destinations/DestinationPage.tsx`:

```typescript
const destinations: Destination[] = [
  {
    slug: 'your-destination',
    name: 'Your Destination',
    nameUr: 'آپ کی منزل',
    description: '...',
    // ... more fields
  }
];
```

### Translations

All UI text is bilingual. Update translations in each component:

```typescript
const translations = {
  en: {
    key: 'English text'
  },
  ur: {
    key: 'اردو متن'
  }
};
```

### Styling

- Global styles: `/styles/globals.css`
- Uses Tailwind CSS v4.0
- Emerald color theme (change in Tailwind classes)

## 🔒 Security Notes

### Important for Production:

1. **Never commit sensitive data**
   - API keys should be in `.env` files (backend only)
   - Use environment variables for all secrets

2. **PII Handling**
   - This platform is designed for demo/prototype use
   - For production with real PII (CNIC, passports):
     - Implement proper encryption
     - Comply with data protection regulations
     - Use secure file storage (e.g., AWS S3 with encryption)
     - Implement audit logs

3. **Authentication**
   - Current demo uses localStorage (insecure for production)
   - Implement httpOnly cookies for JWT tokens
   - Add refresh token mechanism
   - Implement rate limiting

4. **File Uploads**
   - Validate file types and sizes on backend
   - Scan for malware
   - Store with encrypted filenames

## 📱 Features by User Role

### Traveler
- ✅ Browse destinations with maps and weather
- ✅ Search and book hotels/transport
- ✅ Upload CNIC/Passport for bookings
- ✅ View active and past bookings
- ✅ Write reviews for completed bookings
- ✅ Save favorite destinations/packages
- ✅ File GPS-enabled complaints
- ✅ 24/7 chatbot support

### Hotel Partner
- ✅ Self-registration (requires admin approval)
- ✅ Manage room inventory
- ✅ Update pricing and availability
- ✅ Upload room photos
- ✅ View booking history
- ✅ Track revenue

### Transport Partner
- ✅ Self-registration (requires admin approval)
- ✅ Manage vehicle fleet
- ✅ Update availability and routes
- ✅ Set pricing per trip
- ✅ View booking requests
- ✅ Track earnings

### Admin
- ✅ Approve/reject partner registrations
- ✅ Manage all destinations
- ✅ View and resolve complaints
- ✅ Access GPS locations from complaints
- ✅ System analytics and reporting
- ✅ Monitor booking trends
- ✅ Content management

## 🌐 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📞 Emergency Contacts (Built-in)

The footer displays:
- Police: 15
- Ambulance: 1122
- Tourism Helpline: 051-111-888-500

## 🗺️ GPS Complaint System

The complaint form requires GPS location access:
1. User clicks "Get Current Location"
2. Browser requests location permission
3. GPS coordinates are captured
4. Sent to admin panel and local authorities
5. Viewable on admin dashboard with map

## 💳 Payment Integration

Ready for Stripe integration:
- Booking flow includes payment step
- Secure payment processing notes
- Invoice generation placeholder

## 📧 Email Notifications (Mock)

Console logs simulate email sending for:
- Booking confirmations
- Partner approval/rejection
- Complaint acknowledgments
- Password reset links

## 🚦 Next Steps

1. **Set up your backend** (Node.js + MongoDB recommended)
2. **Configure external APIs** (Google Maps, OpenWeather, Stripe)
3. **Update API endpoints** in the frontend files (see TODO comments)
4. **Set up email service** (Nodemailer or SendGrid)
5. **Deploy backend** (Heroku, AWS, or your preferred platform)
6. **Deploy frontend** (Vercel, Netlify, or your hosting)
7. **Configure CORS** to allow frontend-backend communication
8. **Test all user flows** with real data
9. **Implement proper security** (see Security Notes above)
10. **Go live!** 🎉

## 📚 Additional Resources

- See `API_INTEGRATION.md` for detailed backend specifications
- All TODO comments in code indicate backend connection points
- Mock data can be found in dashboard components

## ⚠️ Important Disclaimers

1. **This is a frontend prototype** - All data is currently mocked
2. **Security**: Not production-ready without proper backend security
3. **PII**: Do not collect real PII without proper security measures
4. **Payments**: Stripe integration requires backend implementation
5. **Maps & Weather**: Need real API keys for production use

## 🤝 Support

For backend development, you'll need:
- Node.js / Express.js knowledge
- MongoDB database setup
- API integration experience
- Authentication & security best practices

Good luck building your Northern Pakistan Tourism Platform! 🏔️

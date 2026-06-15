# 🏔️ Northern Pakistan Tourism Platform

A comprehensive, production-ready tourism booking platform for Northern Pakistan destinations including Naran, Hunza, and Skardu.

![Platform Status](https://img.shields.io/badge/Status-Frontend_Complete-success)
![React](https://img.shields.io/badge/React-18.3-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue)
![Tailwind](https://img.shields.io/badge/Tailwind-4.0-cyan)

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Open browser
# Navigate to http://localhost:5173
```

**👉 See [QUICK_START.md](QUICK_START.md) for detailed instructions**

---

## ✨ Key Features

### 🔐 Multi-Role Authentication
- **4 User Types**: Traveler, Hotel Partner, Transport Partner, Admin
- Email/password authentication with JWT ready
- Role-based dashboards and permissions
- Email verification system (backend integration ready)

### 🏨 Comprehensive Booking System
- Hotels, Transport, and Tour Packages
- Advanced search with filters (price, rating, availability)
- 3-step booking process
- Document upload (CNIC/Passport)
- Instant confirmation with email notifications

### 🗺️ Featured Destinations
- **Naran Valley** - Lakes and meadows
- **Hunza Valley** - Ancient forts and mountains
- **Skardu** - Gateway to K2
- Real-time weather integration
- Embedded Google Maps
- Cultural tips and safety guidelines

### 📍 GPS-Enabled Safety
- Location-based complaint system
- Automatic GPS coordinate capture
- Photo upload support
- Instant forwarding to authorities
- Admin complaint management

### ⭐ Review & Rating System
- 5-star rating system
- Verified reviews (booking required)
- Partner response capability
- Most helpful reviews first

### 🌐 Bilingual Support
- Full English/Urdu translation
- Instant language switching
- RTL support for Urdu
- Persistent language preference

### 💬 Intelligent ChatBot
- FAQ-based responses
- Booking assistance
- Weather information
- Safety tips
- Bilingual support

### 📊 Role-Specific Dashboards

**Traveler Dashboard**
- View bookings (active & past)
- Saved items wishlist
- Write and manage reviews

**Hotel Partner Dashboard**
- Room inventory management
- Pricing and availability
- Booking management
- Revenue tracking

**Transport Partner Dashboard**
- Vehicle fleet management
- Trip scheduling
- Customer details
- Earnings overview

**Admin Dashboard**
- Partner approval system
- Complaint management
- Platform analytics
- User oversight

---

## 📱 Pages & Routes

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Landing page with featured destinations |
| Destinations | `/destination/:slug` | Detailed destination pages |
| Search & Book | `/search` | Advanced search with filters |
| Booking | `/booking/:type/:id` | 3-step booking process |
| Login | `/login` | User authentication |
| Sign Up | `/signup` | Multi-role registration |
| Forgot Password | `/forgot-password` | Password reset |
| Dashboard | `/dashboard` | Role-based user dashboard |
| Profile | `/profile` | User settings & preferences |
| File Complaint | `/complaint` | GPS-enabled safety reporting |
| About Us | `/about` | Company information |
| Help Center | `/help` | Searchable FAQs |
| Privacy & Terms | `/privacy` | Privacy policy & terms |

---

## 🛠️ Tech Stack

### Frontend
- **React 18.3+** - UI framework
- **TypeScript** - Type safety
- **React Router v6** - Navigation
- **Tailwind CSS v4** - Styling
- **Lucide React** - Icon system
- **Vite** - Build tool

### Ready for Integration
- **Backend**: Node.js + Express + MongoDB
- **Auth**: JWT tokens
- **Payments**: Stripe
- **Maps**: Google Maps API
- **Weather**: OpenWeather API
- **Email**: Nodemailer
- **Storage**: AWS S3 or similar

---

## 📂 Project Structure

```
/
├── components/
│   ├── auth/              # Login, Signup, Forgot Password
│   ├── booking/           # Booking flow
│   ├── dashboards/        # Role-specific dashboards
│   ├── destinations/      # Destination pages
│   ├── search/            # Search & filters
│   ├── profile/           # User profile
│   ├── pages/             # About, Help, Privacy
│   ├── ui/                # Reusable UI components
│   ├── figma/             # Image handling
│   ├── Header.tsx         # Main navigation
│   ├── Footer.tsx         # Footer with links
│   ├── HomePage.tsx       # Landing page
│   ├── ChatBot.tsx        # FAQ assistant
│   └── ComplaintForm.tsx  # GPS complaint system
├── styles/
│   └── globals.css        # Global styles & Tailwind
├── utils/
│   └── mockData.ts        # Demo data for testing
├── App.tsx                # Main app component
├── package.json           # Dependencies
├── API_INTEGRATION.md     # Backend integration guide
├── SETUP_GUIDE.md         # Detailed setup instructions
├── FEATURES.md            # Complete feature list
├── TROUBLESHOOTING.md     # Problem-solving guide
├── QUICK_START.md         # Get started quickly
└── README.md              # This file
```

---

## 🎯 Demo Accounts

Test the platform with these pre-configured accounts:

```javascript
// Traveler
Email: traveler@test.com
Password: Password123!

// Hotel Partner
Email: hotel@test.com
Password: Password123!

// Transport Partner
Email: transport@test.com
Password: Password123!

// Admin
Email: admin@test.com
Password: Password123!
```

---

## 📚 Documentation

- **[QUICK_START.md](QUICK_START.md)** - Get up and running in minutes
- **[SETUP_GUIDE.md](SETUP_GUIDE.md)** - Complete setup instructions
- **[FEATURES.md](FEATURES.md)** - Full feature list with checkmarks
- **[API_INTEGRATION.md](API_INTEGRATION.md)** - Backend API specifications
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Common issues & solutions

---

## 🎨 Features Highlight

### ✅ Complete (Frontend Ready)
- Multi-role authentication system
- Destination pages with maps & weather
- Advanced search & booking engine
- GPS-enabled complaint system
- Review & rating system
- Bilingual interface (English/Urdu)
- Role-specific dashboards
- Profile management
- Help center with FAQs
- Privacy policy & terms
- ChatBot assistant
- Responsive design (mobile/tablet/desktop)

### ⚠️ Requires Backend Integration
- Real user authentication (JWT)
- Database operations (MongoDB)
- Payment processing (Stripe)
- Email notifications (Nodemailer)
- External APIs (Maps, Weather)
- File storage (documents, photos)
- Real-time availability
- Analytics tracking

---

## 🔌 Backend Integration

This is a **production-ready frontend** that needs your custom Node.js backend.

**See [API_INTEGRATION.md](API_INTEGRATION.md) for:**
- Complete API endpoint specifications
- Request/response formats
- Authentication flow
- Database schema
- Integration examples

---

## 🚀 Deployment

### Frontend Deployment (Current)
Deploy to any static hosting:
- **Vercel** (Recommended)
- **Netlify**
- **GitHub Pages**
- **AWS S3 + CloudFront**

### Full-Stack Deployment (After Backend)
1. Deploy backend to Railway, Render, or AWS
2. Deploy frontend to Vercel/Netlify
3. Configure environment variables
4. Set up domain and SSL
5. Configure CORS
6. Set up database (MongoDB Atlas)
7. Add API keys (Stripe, Maps, Weather)

---

## 🔒 Security Features

### Current (Frontend)
- Input validation
- Password strength requirements
- XSS protection (React)
- Secure file upload UI
- HTTPS ready

### Required (Backend)
- JWT authentication
- Password hashing (bcrypt)
- Rate limiting
- CSRF protection
- SQL injection prevention
- Data encryption
- Secure document storage

---

## 🌍 Internationalization

Currently supports:
- ✅ English (en)
- ✅ Urdu (ur)

Easy to add more languages:
1. Add translations to components
2. Update language toggle
3. Add RTL support if needed

---

## 📊 Mock Data

Includes comprehensive demo data:
- 8+ Hotels across destinations
- 6+ Transport options
- 4+ Tour packages
- Sample bookings
- User reviews
- Analytics data
- Partner information

---

## 🤝 Contributing

This is a private project. For team collaboration:

1. Create feature branch
2. Make changes
3. Test thoroughly
4. Submit for review
5. Merge to main

---

## 📞 Support & Contact

**Emergency Contacts** (Northern Pakistan):
- Police: 15
- Ambulance: 1122
- Tourism Helpline: 051-111-888-500

**Platform Support**:
- Email: support@northernpaktours.pk
- Phone: +92 300 1234567

---

## 📝 License

© 2025 Northern Pakistan Tours. All rights reserved.

---

## 🎉 Status

### Frontend: ✅ 100% Complete
- All pages implemented
- All features working with mock data
- Fully responsive
- Bilingual support
- Production-ready UI

### Backend: ⚠️ Integration Required
- API endpoints documented
- Ready to connect
- See API_INTEGRATION.md

### Production: 🚧 Pending Backend
- Frontend can be deployed now
- Backend integration needed for live data
- API keys required for external services

---

## 🚀 Next Steps

1. **Test the Frontend**
   - Run `npm run dev`
   - Test all features
   - Try demo accounts
   - Switch languages

2. **Set Up Backend**
   - Follow API_INTEGRATION.md
   - Set up MongoDB
   - Configure JWT auth
   - Add API keys

3. **Integration**
   - Connect frontend to backend
   - Replace mock data with API calls
   - Test end-to-end flows
   - Handle errors

4. **Deploy**
   - Deploy backend first
   - Deploy frontend
   - Configure environment
   - Go live!

---

**Built with ❤️ for Northern Pakistan Tourism**

*Explore. Book. Experience the beauty of Northern Pakistan safely and conveniently.*

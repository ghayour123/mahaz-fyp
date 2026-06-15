# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Development Server
```bash
npm run dev
```

### Step 3: Open in Browser
Navigate to: **http://localhost:5173**

---

## ✅ What You Should See

1. **Home Page** - Northern Pakistan Tours landing page
2. **Header** - Logo, navigation menu, language toggle
3. **Footer** - Quick links and contact info

---

## 🎯 Test the Application

### 1. **Browse Without Login**
- ✅ View destinations (click "Destinations" or "Naran" link)
- ✅ Search hotels/transport (click "Search & Book")
- ✅ Read about us (footer link)
- ✅ View help center (footer link)

### 2. **Create Account**
Click "Sign Up" → Choose role:
- **Traveler** - For booking trips
- **Hotel Partner** - To list hotels
- **Transport Partner** - To list vehicles

### 3. **Login with Demo Account**
Click "Login" → Use these credentials:

```
Email: traveler@test.com
Password: Password123!
```

### 4. **Explore Dashboard**
After login, click "Dashboard" to see:
- **Traveler**: View bookings, saved items, reviews
- **Hotel Partner**: Manage rooms and bookings
- **Transport Partner**: Manage vehicles and trips
- **Admin**: Approve partners, view analytics

### 5. **Try Key Features**
- 🗺️ **View Destinations**: Naran, Hunza, Skardu with maps
- 🔍 **Search & Book**: Filter hotels/transport by price, rating
- 📍 **File Complaint**: GPS-enabled safety feature
- 🌐 **Language Toggle**: Switch between English/Urdu
- 💬 **ChatBot**: Click floating chat icon (bottom-right)
- 👤 **Profile**: Edit your information

---

## 📱 Navigation Guide

### Main Pages
| Page | URL | Description |
|------|-----|-------------|
| Home | `/` | Landing page with featured destinations |
| Destinations | `/destination/naran` | View destination details |
| Search | `/search` | Find hotels, transport, packages |
| Complaint | `/complaint` | File GPS-enabled complaint |
| Login | `/login` | User authentication |
| Sign Up | `/signup` | New user registration |
| Dashboard | `/dashboard` | Role-based user dashboard |
| Profile | `/profile` | User profile settings |
| About | `/about` | Company information |
| Help | `/help` | FAQ and support |
| Privacy | `/privacy` | Privacy policy & terms |

### Demo Accounts for All Roles

```javascript
// Traveler Account
Email: traveler@test.com
Password: Password123!

// Hotel Partner Account  
Email: hotel@test.com
Password: Password123!

// Transport Partner Account
Email: transport@test.com
Password: Password123!

// Admin Account
Email: admin@test.com
Password: Password123!
```

---

## 🎨 Features to Test

### ✅ Authentication
- Sign up with different roles
- Login/logout
- Forgot password flow
- Profile management

### ✅ Booking System
1. Go to Search page
2. Select destination & dates
3. Choose hotel or transport
4. Click "Book Now"
5. Complete 3-step booking process

### ✅ Partner Dashboards
**Hotel Partners Can:**
- Add new rooms
- Set prices
- Manage availability
- View bookings

**Transport Partners Can:**
- Add vehicles
- Set daily rates
- Manage features
- Track trips

**Admins Can:**
- Approve/reject partners
- View all complaints
- Monitor analytics
- Manage platform

### ✅ Safety Features
1. Click "File Complaint"
2. Allow location access
3. Select category
4. Upload photo (optional)
5. Submit with GPS coordinates

### ✅ Reviews & Ratings
- View hotel/transport ratings
- Read traveler reviews
- Write reviews (after booking)
- 5-star rating system

### ✅ Bilingual Interface
- Click language toggle (top-right)
- Switch between English ↔ Urdu
- All content translates
- Preference saved locally

---

## 📊 Sample Data Available

The app includes mock data for:
- **8 Hotels** in different destinations
- **6 Transport** options (cars, vans, buses)
- **4 Tour Packages** with itineraries
- **Sample Bookings** for demo users
- **Reviews & Ratings** for all services
- **Analytics Data** for admin dashboard

---

## 🛠️ Development Tools

### VS Code Extensions (Recommended)
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- ESLint
- Prettier

### Browser Extensions (Recommended)
- React Developer Tools
- Redux DevTools (if using Redux)

### Useful Commands
```bash
# Install new package
npm install package-name

# Remove package
npm uninstall package-name

# Update packages
npm update

# Check for outdated packages
npm outdated

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 🐛 Common First-Time Issues

### Issue: "Port 5173 already in use"
**Solution**: 
```bash
# Kill the process
npx kill-port 5173

# Or change port in vite.config.ts
```

### Issue: Blank white screen
**Solution**:
1. Check browser console (F12)
2. Look for error messages
3. Clear browser cache (Ctrl+Shift+Delete)
4. Hard refresh (Ctrl+F5)

### Issue: "Module not found"
**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Issue: Images not loading
**Solution**: Using mock data - images load from Unsplash
- Check internet connection
- Images may take time to load initially

---

## 📖 Next Steps

### For Development:
1. ✅ Review `SETUP_GUIDE.md` for detailed setup
2. ✅ Read `API_INTEGRATION.md` for backend connection
3. ✅ Check `FEATURES.md` for complete feature list
4. ✅ See `TROUBLESHOOTING.md` if you have issues

### For Production:
1. ⚠️ Set up your backend (Node.js + MongoDB)
2. ⚠️ Configure API endpoints
3. ⚠️ Add API keys (Google Maps, OpenWeather, Stripe)
4. ⚠️ Set up email service (Nodemailer)
5. ⚠️ Deploy to hosting (Vercel, Netlify, etc.)

---

## 🎯 Key Features Overview

| Feature | Status | Description |
|---------|--------|-------------|
| Multi-role Auth | ✅ Working | 4 user types with different permissions |
| Destination Pages | ✅ Working | Naran, Hunza, Skardu with maps & weather |
| Search & Filters | ✅ Working | Advanced filtering by price, rating, type |
| Booking System | ✅ Working | 3-step process with document upload |
| GPS Complaints | ✅ Working | Location-based safety reporting |
| Reviews | ✅ Working | 5-star ratings with comments |
| Dashboards | ✅ Working | Unique dashboard for each role |
| Bilingual | ✅ Working | Full English/Urdu support |
| ChatBot | ✅ Working | FAQ assistant (bottom-right) |
| Profile | ✅ Working | User settings and preferences |
| Help Center | ✅ Working | Searchable FAQs |

---

## 💡 Tips

1. **Use demo accounts** - Pre-configured for testing
2. **Toggle language** - See Urdu translations
3. **Try all roles** - Each has unique features
4. **File a complaint** - Test GPS feature (allow location)
5. **Book something** - Complete the full flow
6. **Chat with bot** - Ask about bookings, weather, safety
7. **Check mobile view** - Fully responsive design

---

## 🎉 You're Ready!

The application is fully functional with mock data. Start exploring and testing all features!

**Need Help?** Check `TROUBLESHOOTING.md`

**Want to Deploy?** Read `API_INTEGRATION.md` for backend setup

---

**Happy Testing! 🚀**

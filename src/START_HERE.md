# 🚀 Quick Start Guide - Northern Pakistan Tours

Welcome! This guide will get your tourism platform up and running in just a few minutes.

## ⚡ Super Quick Start (3 Steps)

### Step 1: Install Dependencies
Open your terminal in this project directory and run:

```bash
npm install
```

**Using Yarn?** Run `yarn install` instead  
**Using PNPM?** Run `pnpm install` instead

This will download all required packages (~2-3 minutes on fast internet).

---

### Step 2: Set Up Environment (Optional but Recommended)

Copy the environment template:

```bash
cp .env.example .env
```

**For now, you can skip editing the `.env` file** - the app will work with mock data!

When you're ready to connect real services, edit `.env` and add your API keys:
- Google Maps API key (for maps)
- OpenWeather API key (for weather)
- Your backend API URL
- Stripe public key (for payments)

---

### Step 3: Start the Development Server

```bash
npm run dev
```

**That's it!** 🎉

The application will automatically open in your browser at:
**http://localhost:3000**

---

## 🎯 What You Get

Your platform includes **25 complete pages**:

### 🌟 For Travelers
- Browse destinations (Hunza, Naran, Skardu, etc.)
- Search & book hotels and transport
- View real-time weather
- See locations on Google Maps
- Write reviews
- File GPS-tagged complaints
- Manage bookings

### 🏨 For Hotel Partners
- Add and manage rooms
- Handle bookings
- Track earnings
- View guest reviews

### 🚗 For Transport Partners
- Add vehicles and packages
- Manage reservations
- Monitor revenue

### 👨‍💼 For Administrators
- Approve new partners
- View analytics & reports
- Manage users
- Handle complaints

---

## 📱 All 25 Pages Ready to Use

| # | Page | URL | Status |
|---|------|-----|--------|
| 1 | Home Page | `/` | ✅ Complete |
| 2 | Search Results | `/search` | ✅ Complete |
| 3 | Destination (Hunza) | `/destination/hunza` | ✅ Complete |
| 4 | Destination (Naran) | `/destination/naran` | ✅ Complete |
| 5 | Destination (Skardu) | `/destination/skardu` | ✅ Complete |
| 6 | Login | `/login` | ✅ Complete |
| 7 | Signup | `/signup` | ✅ Complete |
| 8 | Forgot Password | `/forgot-password` | ✅ Complete |
| 9 | Email Verification | `/verify-email` | ✅ Complete |
| 10 | Traveler Dashboard | `/dashboard/traveler` | ✅ Complete |
| 11 | Hotel Dashboard | `/dashboard/hotel` | ✅ Complete |
| 12 | Transport Dashboard | `/dashboard/transport` | ✅ Complete |
| 13 | Admin Dashboard | `/dashboard/admin` | ✅ Complete |
| 14 | Booking Page | `/booking/:id` | ✅ Complete |
| 15 | Booking Confirmation | `/booking-confirmation` | ✅ Complete |
| 16 | Profile Page | `/profile` | ✅ Complete |
| 17 | Partner Verification | `/partner-verification` | ✅ Complete |
| 18 | Analytics & Reports | `/admin/analytics` | ✅ Complete |
| 19 | Complaint Detail | `/complaint/:id` | ✅ Complete |
| 20 | About Page | `/about` | ✅ Complete |
| 21 | Help Page | `/help` | ✅ Complete |
| 22 | Privacy Policy | `/privacy` | ✅ Complete |

Plus: Modals for adding rooms, vehicles, reviews, and complaints!

---

## 🔧 Useful Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Check for errors
npm run lint
```

---

## 🌐 Testing Different User Roles

The app uses **localStorage** to simulate authentication. To test different user types:

### Test as Traveler
1. Go to `/signup`
2. Choose "Traveler" role
3. Complete signup
4. Access traveler dashboard at `/dashboard/traveler`

### Test as Hotel Partner
1. Sign up with "Hotel Partner" role
2. Upload verification documents at `/partner-verification`
3. Access hotel dashboard at `/dashboard/hotel`

### Test as Transport Partner
1. Sign up with "Transport Partner" role
2. Complete verification
3. Access transport dashboard at `/dashboard/transport`

### Test as Admin
1. Sign up with "Admin" role (or manually set in localStorage)
2. Access admin dashboard at `/dashboard/admin`
3. View analytics at `/admin/analytics`

---

## 📂 Project Structure Quick Reference

```
northern-pakistan-tours/
├── src/
│   └── main.tsx              ← App entry point
├── components/
│   ├── auth/                 ← Login, Signup, etc.
│   ├── booking/              ← Booking pages
│   ├── dashboards/           ← All 4 dashboards
│   ├── destinations/         ← Destination pages
│   ├── ui/                   ← Reusable components
│   ├── Header.tsx            ← Navigation
│   ├── Footer.tsx            ← Footer
│   └── HomePage.tsx          ← Landing page
├── styles/
│   └── globals.css           ← All styles
├── utils/
│   └── mockData.ts           ← Sample data
├── App.tsx                   ← Main app + routing
├── package.json              ← Dependencies
└── .env                      ← API keys (create this)
```

---

## 🆘 Common Issues & Fixes

### Issue: "Port 3000 already in use"
**Fix:** Either close the other app using port 3000, or change the port in `vite.config.ts`:
```typescript
server: {
  port: 3001,  // Change to any port
}
```

### Issue: Dependencies won't install
**Fix:** Clear cache and try again:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Issue: TypeScript errors
**Fix:** Make sure you have the right version:
```bash
npm install -D typescript@^5.5.3
```

### Issue: App won't build
**Fix:** Clear Vite cache:
```bash
rm -rf node_modules/.vite dist
npm install
npm run build
```

---

## 🔗 Connecting to Your Backend

When your Node.js backend is ready:

1. **Start your backend** (usually on port 5000)

2. **Update `.env`**:
   ```env
   VITE_API_BASE_URL=http://localhost:5000/api
   ```

3. **Update API calls** in components to use:
   ```javascript
   const API_URL = import.meta.env.VITE_API_BASE_URL;
   ```

4. **Backend endpoints needed**: See `RUNNING_INSTRUCTIONS.md` for full API list

---

## 📚 More Documentation

- **Full instructions**: `RUNNING_INSTRUCTIONS.md`
- **Features list**: `FEATURES.md`
- **Backend integration**: `API_INTEGRATION.md`
- **Troubleshooting**: `TROUBLESHOOTING.md`

---

## 🎨 Design & Features

✅ Fully responsive (mobile, tablet, desktop)  
✅ Modern UI with shadcn components  
✅ TailwindCSS v4.0 styling  
✅ TypeScript for type safety  
✅ Bilingual support structure (English/Urdu)  
✅ Dark mode ready  
✅ Accessibility features  
✅ Mock data for offline development  

---

## 🚀 Ready for Production?

When you're ready to deploy:

1. Build the app: `npm run build`
2. Deploy the `dist` folder to your hosting (Vercel, Netlify, etc.)
3. Set environment variables on your hosting platform
4. Point to your production backend API

---

## 💬 Need Help?

- Check `TROUBLESHOOTING.md` for common issues
- Review `API_INTEGRATION.md` for backend integration
- See `FEATURES.md` for detailed feature documentation

---

**Happy Coding! 🎉**

Built for Northern Pakistan tourism - Showcasing the beauty of Hunza, Naran, Skardu, and beyond.

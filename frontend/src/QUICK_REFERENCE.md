# ⚡ Quick Reference Card

## 🚀 Super Quick Start (Copy & Paste)

```bash
npm install
npm run dev
```

Open: **http://localhost:3000**

---

## 📋 Essential Commands

| Command | What It Does |
|---------|-------------|
| `npm install` | Install all dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## 📂 Key Files & Locations

| File | Location | Purpose |
|------|----------|---------|
| Main App | `/App.tsx` | Routing & auth |
| Entry Point | `/src/main.tsx` | React mount |
| Styles | `/styles/globals.css` | All CSS |
| Components | `/components/` | All UI components |
| Mock Data | `/utils/mockData.ts` | Sample data |
| Config | `/.env` | API keys |

---

## 🎯 All 25 Pages

### Public (6)
- `/` - Home
- `/search` - Search
- `/destination/hunza` - Hunza
- `/about` - About
- `/help` - Help
- `/privacy` - Privacy

### Auth (4)
- `/login` - Login
- `/signup` - Signup
- `/forgot-password` - Reset
- `/verify-email` - Verify

### Traveler (2)
- `/dashboard/traveler` - Dashboard
- `/booking/:id` - Book

### Partner (3)
- `/dashboard/hotel` - Hotel
- `/dashboard/transport` - Transport
- `/partner-verification` - Verify

### Admin (3)
- `/dashboard/admin` - Dashboard
- `/admin/analytics` - Reports
- `/complaint/:id` - Complaints

### Other (2)
- `/profile` - Profile
- `/booking-confirmation` - Success

---

## 👥 Test Users (Mock Data)

Login with any credentials - stored in localStorage

**Roles:**
- Traveler
- Hotel Partner
- Transport Partner
- Admin

---

## 🔧 Common Issues & Fixes

| Problem | Solution |
|---------|----------|
| Port in use | Change port in `vite.config.ts` |
| Won't install | `rm -rf node_modules && npm install` |
| Build errors | `rm -rf dist .vite && npm run build` |
| TypeScript errors | Check imports and types |
| Blank page | Check browser console (F12) |

---

## 📚 Documentation Guide

| Need | Read This |
|------|-----------|
| Get started NOW | `START_HERE.md` ⭐ |
| Detailed setup | `RUNNING_INSTRUCTIONS.md` |
| Full overview | `PROJECT_OVERVIEW.md` |
| Commands list | `COMMANDS.md` |
| Verify setup | `check-setup.md` |
| What was added | `FILES_SUMMARY.md` |

---

## 🌐 Environment Variables

```env
VITE_API_BASE_URL=http://localhost:5000/api
VITE_GOOGLE_MAPS_API_KEY=your_key
VITE_OPENWEATHER_API_KEY=your_key
VITE_STRIPE_PUBLIC_KEY=your_key
```

**Optional!** App works without these (uses mock data)

---

## 🎨 Tech Stack

- **React** 18.3.1
- **TypeScript** 5.5.3
- **TailwindCSS** 4.0
- **Vite** 5.4.2
- **React Router** 6.26.1
- **shadcn/ui** (Radix UI)
- **Lucide** Icons

---

## 📱 Responsive Breakpoints

- **Mobile:** < 768px
- **Tablet:** 768px - 1024px
- **Desktop:** > 1024px

---

## 🔗 Important Folders

```
/components/auth/       - Login, signup
/components/dashboards/ - All dashboards
/components/ui/         - Reusable components
/styles/               - Global CSS
/utils/                - Mock data
```

---

## 🎯 Project Stats

- **Pages:** 25
- **Components:** 75+
- **Dependencies:** 40+
- **Lines of Code:** 15,000+

---

## 🆘 Emergency Reset

```bash
rm -rf node_modules package-lock.json dist .vite
npm cache clean --force
npm install
npm run dev
```

---

## 📞 Get Help

1. Check browser console (F12)
2. Read error messages carefully
3. See `TROUBLESHOOTING.md`
4. Check `START_HERE.md`

---

## ✅ Is It Working?

**YES if you see:**
- ✅ Home page loads
- ✅ Navigation works
- ✅ Can click destinations
- ✅ Can view search page
- ✅ Login/signup forms work

**NO if you see:**
- ❌ Blank white page
- ❌ "Cannot find module" errors
- ❌ TypeScript errors
- ❌ Port in use errors

→ See troubleshooting docs

---

## 🚀 Deploy Checklist

- [ ] `npm run build` succeeds
- [ ] Set `.env` variables on host
- [ ] Upload `dist/` folder
- [ ] Test all routes work
- [ ] Check mobile responsiveness
- [ ] Verify API connections

---

## 💡 Pro Tips

✅ Use `npm ci` for faster installs  
✅ Clear cache if issues: `rm -rf .vite`  
✅ Check network tab for API errors  
✅ Use React DevTools for debugging  
✅ Test on mobile with `host: '0.0.0.0'`  

---

## 🎉 Success Indicators

After `npm run dev`:

```
  VITE v5.4.2  ready in XXX ms

  ➜  Local:   http://localhost:3000/
  ➜  Network: use --host to expose
```

= **YOU'RE GOOD TO GO!** 🎉

---

**Print this for quick reference!**

Northern Pakistan Tours v1.0.0 | December 2025

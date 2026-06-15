# Troubleshooting Guide

## Application Not Loading?

If you're experiencing issues viewing the application, try these steps:

### 1. **Restart the Development Server**

The most common fix - stop and restart your development server:

```bash
# Press Ctrl+C to stop the server
# Then restart it:
npm run dev
```

### 2. **Clear Browser Cache**

- **Chrome/Edge**: Press `Ctrl + Shift + Delete` (Windows) or `Cmd + Shift + Delete` (Mac)
- **Firefox**: Press `Ctrl + Shift + Delete`
- Select "Cached images and files" and clear
- Refresh the page with `Ctrl + F5` (hard refresh)

### 3. **Check Console for Errors**

Open Browser Developer Tools:
- **Chrome/Edge**: Press `F12` or `Ctrl + Shift + I`
- **Firefox**: Press `F12`
- Look at the "Console" tab for any red error messages

Common errors and fixes:
- **Module not found**: Run `npm install` again
- **Port already in use**: Change port or kill the process
- **Syntax errors**: Check the error message for file location

### 4. **Reinstall Dependencies**

If modules are missing or corrupted:

```bash
# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall everything
npm install

# Restart dev server
npm run dev
```

### 5. **Check Port Availability**

The app runs on port 5173 by default. Make sure:
- Port 5173 is not being used by another application
- Your firewall isn't blocking it
- Try accessing: `http://localhost:5173`

### 6. **Browser Compatibility**

Make sure you're using a modern browser:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Edge 90+
- ✅ Safari 14+

### 7. **Environment Setup**

Verify you have:
- **Node.js**: v16 or higher (`node --version`)
- **npm**: v7 or higher (`npm --version`)

### 8. **Common Loading Issues**

#### Blank White Screen
- Check browser console for JavaScript errors
- Verify all imports in `/App.tsx` are correct
- Make sure all component files exist

#### Stuck on Loading Spinner
- Check if there's an error in `useEffect` hooks
- Verify `localStorage` is accessible (not disabled)
- Clear browser localStorage: `localStorage.clear()` in console

#### 404 Errors
- Make sure you're accessing the correct URL: `http://localhost:5173`
- Check if dev server is actually running
- Look for error messages in terminal

#### Route Not Found
- Verify React Router is installed: `npm list react-router-dom`
- Check `/App.tsx` for route configuration
- Make sure you're using the correct path

### 9. **File Path Issues**

If you see "Module not found" errors:
- All new pages are in `/components/pages/` folder
- ProfilePage is in `/components/profile/` folder
- All imports use relative paths from `/App.tsx`

### 10. **Quick Diagnostic Test**

Run this in your browser console (F12 -> Console tab):

```javascript
// Should show React version
console.log(React.version);

// Should show current route
console.log(window.location.pathname);

// Should show stored user (if logged in)
console.log(localStorage.getItem('user'));
```

---

## Still Not Working?

### Check These Files Exist:
- ✅ `/App.tsx`
- ✅ `/components/Header.tsx`
- ✅ `/components/Footer.tsx`
- ✅ `/components/HomePage.tsx`
- ✅ `/components/profile/ProfilePage.tsx`
- ✅ `/components/pages/AboutPage.tsx`
- ✅ `/components/pages/HelpPage.tsx`
- ✅ `/components/pages/PrivacyPage.tsx`

### Verify All Routes Work:
1. Home: `http://localhost:5173/`
2. Login: `http://localhost:5173/login`
3. Search: `http://localhost:5173/search`
4. About: `http://localhost:5173/about`
5. Help: `http://localhost:5173/help`
6. Privacy: `http://localhost:5173/privacy`

---

## Testing the Application

### Quick Test Steps:
1. Go to `http://localhost:5173/`
2. Click "Sign Up"
3. Create a test traveler account
4. Navigate through different pages
5. Test language toggle (English/Urdu)

### Demo Credentials:
Login with these for different roles:

**Traveler**
- Email: `traveler@test.com`
- Password: `Password123!`

**Hotel Partner**
- Email: `hotel@test.com`
- Password: `Password123!`

**Transport Partner**
- Email: `transport@test.com`
- Password: `Password123!`

**Admin**
- Email: `admin@test.com`
- Password: `Password123!`

---

## Development Server Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install dependencies
npm install

# Update all packages
npm update
```

---

## Browser DevTools Tips

### Check Network Tab
1. Open DevTools (F12)
2. Go to "Network" tab
3. Refresh page
4. Look for failed requests (red status codes)
5. Check if all assets loaded

### Check React DevTools
1. Install React DevTools browser extension
2. Open DevTools
3. Go to "Components" tab
4. Inspect component tree and props

### Check Application Tab
1. Open DevTools (F12)
2. Go to "Application" tab
3. Check Local Storage for stored user data
4. Clear storage if needed

---

## Contact Support

If none of these solutions work:

1. **Describe the issue**: What do you see? Blank screen? Error message?
2. **Share console errors**: Copy any red error messages
3. **Share terminal output**: What does the terminal show?
4. **Browser info**: Which browser and version?
5. **Steps to reproduce**: What did you do before the error?

---

**Last Updated**: December 3, 2025

# 🎮 Quick Command Reference

Essential commands for running and managing the Northern Pakistan Tours platform.

---

## 🚀 Getting Started Commands

### Initial Setup
```bash
# Install all dependencies
npm install

# Or with yarn
yarn install

# Or with pnpm
pnpm install
```

### Create Environment File
```bash
# Copy environment template
cp .env.example .env

# On Windows (PowerShell)
copy .env.example .env

# On Windows (CMD)
copy .env.example .env
```

---

## 💻 Development Commands

### Start Development Server
```bash
# Start the app (default port: 3000)
npm run dev

# App will open at: http://localhost:3000
```

### Build for Production
```bash
# Create optimized production build
npm run build

# Output directory: dist/
```

### Preview Production Build
```bash
# Preview the production build locally
npm run preview

# Opens at: http://localhost:4173
```

### Run Linting (if configured)
```bash
# Check code for errors
npm run lint
```

---

## 🧹 Cleanup Commands

### Clear Node Modules
```bash
# Remove all dependencies
rm -rf node_modules

# On Windows
rmdir /s /q node_modules
```

### Clear Build Artifacts
```bash
# Remove build outputs
rm -rf dist .vite

# On Windows
rmdir /s /q dist .vite
```

### Full Clean Reinstall
```bash
# Complete cleanup and fresh install
rm -rf node_modules package-lock.json dist .vite
npm install
npm run dev
```

---

## 📦 Package Management

### Update Dependencies
```bash
# Update all packages to latest
npm update

# Update specific package
npm update react react-dom

# Check for outdated packages
npm outdated
```

### Add New Package
```bash
# Install and save to package.json
npm install package-name

# Install as dev dependency
npm install -D package-name

# Install specific version
npm install package-name@1.2.3
```

### Remove Package
```bash
# Uninstall package
npm uninstall package-name
```

---

## 🔍 Debugging Commands

### Check Node Version
```bash
node --version
# Should show: v18.x.x or higher
```

### Check npm Version
```bash
npm --version
# Should show: 9.x.x or higher
```

### Check Installed Packages
```bash
# List all installed packages
npm list

# List top-level packages only
npm list --depth=0
```

### Clear npm Cache
```bash
# Clear npm cache
npm cache clean --force
```

### Verify Installation
```bash
# Check for issues in node_modules
npm audit

# Fix vulnerabilities automatically
npm audit fix

# Force fix (may introduce breaking changes)
npm audit fix --force
```

---

## 🌐 Port Management

### Change Development Port
Edit `vite.config.ts`:
```typescript
server: {
  port: 3001, // Change to desired port
  open: true,
}
```

### Check What's Using a Port (Unix/Mac)
```bash
# Find process using port 3000
lsof -i :3000

# Kill process on port 3000
kill -9 $(lsof -t -i:3000)
```

### Check What's Using a Port (Windows)
```cmd
# Find process using port 3000
netstat -ano | findstr :3000

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

---

## 📝 Git Commands (Optional)

### Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit: Northern Pakistan Tours v1.0"
```

### Create .gitignore
```bash
# Already created in project
cat .gitignore
```

### Common Git Operations
```bash
# Check status
git status

# Stage all changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to remote
git push origin main

# Pull latest changes
git pull origin main
```

---

## 🔧 Configuration Commands

### View Environment Variables
```bash
# Print environment variables (Unix/Mac)
cat .env

# Print environment variables (Windows)
type .env
```

### Edit Configuration Files
```bash
# Edit package.json
nano package.json  # Or use your preferred editor

# Edit TypeScript config
nano tsconfig.json

# Edit Vite config
nano vite.config.ts
```

---

## 📊 Testing & Performance

### Check Bundle Size
```bash
# Build and analyze
npm run build

# Check dist folder size (Unix/Mac)
du -sh dist/

# Check dist folder size (Windows)
dir dist
```

### Performance Profiling
```bash
# Build with sourcemaps
npm run build

# The dist/ folder will include .map files for debugging
```

---

## 🐛 Troubleshooting Commands

### Fix TypeScript Errors
```bash
# Reinstall TypeScript
npm install -D typescript@^5.5.3

# Check TypeScript version
npx tsc --version
```

### Fix React Errors
```bash
# Reinstall React
npm install react@^18.3.1 react-dom@^18.3.1
```

### Fix Build Errors
```bash
# Clear cache and rebuild
rm -rf node_modules/.vite dist
npm install
npm run build
```

### Reset Everything
```bash
# Nuclear option - reset everything
rm -rf node_modules package-lock.json dist .vite node_modules/.cache
npm cache clean --force
npm install
npm run dev
```

---

## 📱 Mobile Testing

### Test on Local Network
```bash
# Find your local IP (Unix/Mac)
ifconfig | grep "inet "

# Find your local IP (Windows)
ipconfig

# Access from mobile:
# http://YOUR_IP_ADDRESS:3000
```

### Enable Network Access
Edit `vite.config.ts`:
```typescript
server: {
  host: '0.0.0.0', // Allow network access
  port: 3000,
  open: true,
}
```

---

## 🚀 Deployment Commands

### Deploy to Vercel
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod
```

### Deploy to Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Build
npm run build

# Deploy
netlify deploy

# Deploy to production
netlify deploy --prod
```

### Manual Deployment
```bash
# Build
npm run build

# Upload dist/ folder to your hosting service
# Files are in: ./dist/
```

---

## 🔐 Environment Management

### Create Multiple Environment Files
```bash
# Development
.env.development

# Production
.env.production

# Local (gitignored)
.env.local
```

### Load Specific Environment
```bash
# Vite automatically loads:
# .env                # loaded in all cases
# .env.local          # loaded in all cases, ignored by git
# .env.[mode]         # only loaded in specified mode
# .env.[mode].local   # only loaded in specified mode, ignored by git
```

---

## 📋 Quick Reference

### Most Used Commands
```bash
npm install        # Install dependencies
npm run dev        # Start development
npm run build      # Build for production
npm run preview    # Preview production build
```

### Emergency Commands
```bash
# Something's broken? Try this:
rm -rf node_modules package-lock.json
npm install
npm run dev

# Still broken? Try this:
npm cache clean --force
rm -rf node_modules package-lock.json dist .vite
npm install
npm run dev
```

---

## 🆘 Get Help

### View Package Scripts
```bash
# See all available scripts
npm run
```

### View Package Info
```bash
# See package details
npm info package-name

# See package versions
npm view package-name versions
```

### Node/npm Help
```bash
# Get help
npm help
node --help

# Get help for specific command
npm help install
```

---

## 📚 Documentation Commands

### Generate Documentation
```bash
# View project structure
tree -L 2 -I 'node_modules|dist'

# Count lines of code
find . -name '*.tsx' -o -name '*.ts' | xargs wc -l
```

### Project Statistics
```bash
# Count components
find components -name '*.tsx' | wc -l

# Count total files
find . -type f -not -path './node_modules/*' | wc -l
```

---

## 💡 Pro Tips

### Faster Install
```bash
# Use npm ci for faster, clean install (requires package-lock.json)
npm ci
```

### Run Multiple Commands
```bash
# Install and start in one go
npm install && npm run dev
```

### Background Process
```bash
# Run dev server in background (Unix/Mac)
npm run dev &

# View background jobs
jobs

# Bring to foreground
fg
```

### Save Command Output
```bash
# Save build output to file
npm run build > build-log.txt 2>&1
```

---

**Quick Access:**
- 📖 [START_HERE.md](START_HERE.md) - Quick start guide
- 📘 [RUNNING_INSTRUCTIONS.md](RUNNING_INSTRUCTIONS.md) - Detailed instructions
- 📗 [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md) - Complete overview
- 📕 [TROUBLESHOOTING.md](TROUBLESHOOTING.md) - Fix common issues

---

**Last Updated:** December 2025  
**Platform:** Northern Pakistan Tours v1.0.0

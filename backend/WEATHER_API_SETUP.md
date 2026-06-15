# OpenWeatherMap API Setup Guide

## Step-by-Step Instructions

### Step 1: Account Banayein
1. Website par jayein: https://openweathermap.org
2. Top right corner mein "Sign Up" button click karein
3. Form fill karein:
   - Username (apna unique username)
   - Email address
   - Password
   - Terms & Conditions accept karein
4. "Create Account" button click karein

### Step 2: Email Verify Karein
1. Apne email inbox check karein
2. OpenWeatherMap se verification email aayega
3. Email mein verification link click karein

### Step 3: API Key Get Karein
1. Login karein: https://openweathermap.org/api
2. Top menu se "API keys" tab select karein
3. "Create key" button click karein
4. Key name dein (e.g., "Northern Pakistan Tourism")
5. "Generate" button click karein
6. API key copy karein (yeh sirf ek baar dikhayi degi)

### Step 4: .env File Mein Add Karein
1. Backend folder mein `.env` file open karein
2. Ye line add karein:
```
OPENWEATHER_API_KEY=your_actual_api_key_here
```
3. `your_actual_api_key_here` ko apni actual API key se replace karein
4. File save karein

### Step 5: Server Restart Karein
1. Backend server stop karein (Ctrl+C)
2. Phir se start karein: `npm run dev`
3. Ab weather API kaam karega

## Free Tier Details

✅ **100% FREE**
- 1,000 API calls per day
- Current weather data
- 5-day forecast
- No credit card required
- No payment needed

## API Key Format
Example: `a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6`

## Important Notes
- API key ko kabhi bhi public repository mein commit mat karna
- `.env` file hamesha `.gitignore` mein honi chahiye
- Daily limit 1000 calls hai - agar zyada chahiye to paid plan le sakte hain

## Testing
Server start karne ke baad, weather queries chatbot mein test karein:
- "Naran weather"
- "Hunza weather"  
- "Skardu weather"

Har destination ka alag weather data aayega!

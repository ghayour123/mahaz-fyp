# API Integration Guide

This document outlines how to connect this frontend application to your custom backend.

## Backend API Endpoints Required

### Authentication Endpoints

#### POST /api/auth/signup
Create a new user account
```json
Request:
{
  "name": "John Doe",
  "email": "user@example.com",
  "password": "SecurePass123!",
  "role": "traveler" | "hotel_partner" | "transport_partner"
}

Response:
{
  "user": {
    "id": "string",
    "name": "string",
    "email": "string",
    "role": "string",
    "approved": boolean
  },
  "token": "JWT_TOKEN"
}
```

#### POST /api/auth/login
User login
```json
Request:
{
  "email": "user@example.com",
  "password": "password"
}

Response:
{
  "user": { /* user object */ },
  "token": "JWT_TOKEN"
}
```

#### POST /api/auth/forgot-password
Request password reset
```json
Request:
{
  "email": "user@example.com"
}

Response:
{
  "message": "Reset email sent"
}
```

### Destination Endpoints

#### GET /api/destinations
Get all destinations

#### GET /api/destinations/:slug
Get specific destination details

#### GET /api/destinations/:slug/weather
Get real-time weather for destination
- Integrate with OpenWeather API
- Return temperature, conditions, humidity, wind

### Search & Booking Endpoints

#### GET /api/search
Search for hotels, transport, or packages
```
Query Parameters:
- destination: string
- type: "hotel" | "transport" | "package" | "all"
- minPrice: number
- maxPrice: number
- minRating: number
- checkIn: date (for hotels)
- checkOut: date (for hotels)
```

#### POST /api/bookings
Create a new booking
```json
Request:
{
  "type": "hotel" | "transport" | "package",
  "itemId": "string",
  "checkIn": "date",
  "checkOut": "date",
  "guests": number,
  "documentUrl": "string" (optional - for uploaded CNIC/passport)
}

Response:
{
  "bookingId": "string",
  "status": "confirmed" | "pending",
  "confirmationEmail": "sent"
}
```

#### GET /api/bookings/user/:userId
Get user's bookings

### File Upload Endpoint

#### POST /api/upload/document
Upload CNIC/Passport
```
Content-Type: multipart/form-data
- Secure storage required
- Return URL to stored document
```

### Complaint Endpoints

#### POST /api/complaints
Submit a complaint
```json
Request:
{
  "title": "string",
  "description": "string",
  "category": "safety" | "service" | "fraud" | "other",
  "location": {
    "lat": number,
    "lng": number
  },
  "photoUrl": "string" (optional)
}

Response:
{
  "complaintId": "string",
  "status": "submitted",
  "notified": ["tourism_dept", "local_police"]
}
```

### Partner Endpoints

#### GET /api/partners/hotels/:partnerId/rooms
Get hotel partner's rooms

#### POST /api/partners/hotels/rooms
Add new room

#### PUT /api/partners/hotels/rooms/:roomId
Update room details

#### GET /api/partners/transport/:partnerId/vehicles
Get transport partner's vehicles

#### POST /api/partners/transport/vehicles
Add new vehicle

#### PUT /api/partners/transport/vehicles/:vehicleId
Update vehicle details

### Admin Endpoints

#### GET /api/admin/partners/pending
Get pending partner approvals

#### POST /api/admin/partners/:partnerId/approve
Approve partner

#### POST /api/admin/partners/:partnerId/reject
Reject partner

#### GET /api/admin/complaints
Get all complaints

#### PUT /api/admin/complaints/:complaintId/resolve
Mark complaint as resolved

#### GET /api/admin/analytics
Get system analytics

## External API Integrations

### Google Maps API
- Obtain API key from Google Cloud Console
- Enable Maps JavaScript API and Geocoding API
- Update iframe src in DestinationPage.tsx if needed

### OpenWeather API
- Sign up at https://openweathermap.org/api
- Get API key
- Call endpoint: `https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API_KEY}`

### Stripe Payment Integration
- Create Stripe account
- Get publishable and secret keys
- Implement Stripe Checkout or Payment Intents
- Handle webhooks for payment confirmation

## Email Service (Nodemailer)

Configure email sending for:
- Booking confirmations
- Password resets
- Complaint notifications

Example Nodemailer configuration:
```javascript
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});
```

## Environment Variables

Create `.env` file in your backend:
```
DATABASE_URL=mongodb://localhost:27017/northern-tours
JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
OPENWEATHER_API_KEY=your_api_key
GOOGLE_MAPS_API_KEY=your_api_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

## Database Schema (MongoDB)

### Users Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  role: String (enum: traveler, hotel_partner, transport_partner, admin),
  approved: Boolean,
  createdAt: Date
}
```

### Hotels Collection
```javascript
{
  _id: ObjectId,
  partnerId: ObjectId (ref: Users),
  name: String,
  destination: String,
  rooms: [{
    name: String,
    price: Number,
    available: Boolean,
    facilities: [String],
    images: [String]
  }],
  rating: Number,
  reviews: [{
    userId: ObjectId,
    rating: Number,
    comment: String,
    date: Date
  }]
}
```

### Transport Collection
```javascript
{
  _id: ObjectId,
  partnerId: ObjectId (ref: Users),
  vehicles: [{
    name: String,
    type: String,
    price: Number,
    available: Boolean,
    capacity: Number,
    features: [String],
    images: [String]
  }],
  rating: Number,
  reviews: [...]
}
```

### Bookings Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: Users),
  type: String (enum: hotel, transport, package),
  itemId: ObjectId,
  checkIn: Date,
  checkOut: Date,
  guests: Number,
  status: String (enum: confirmed, pending, cancelled),
  amount: Number,
  documentUrl: String,
  createdAt: Date
}
```

### Complaints Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: Users),
  title: String,
  description: String,
  category: String,
  location: {
    lat: Number,
    lng: Number
  },
  photoUrl: String,
  status: String (enum: pending, resolved),
  createdAt: Date
}
```

## Security Considerations

1. **Authentication**: Implement JWT-based authentication
2. **Password Hashing**: Use bcrypt for password hashing
3. **Input Validation**: Validate all inputs on backend
4. **XSS Protection**: Sanitize user inputs
5. **SQL Injection**: Use parameterized queries (MongoDB: use Mongoose)
6. **HTTPS**: Deploy with SSL certificate
7. **File Upload**: Validate file types and sizes
8. **Rate Limiting**: Implement rate limiting for API endpoints
9. **CORS**: Configure CORS properly for your frontend domain

## Frontend Integration Points

### Update API Calls in:

1. **App.tsx**
   - `login()` function
   - `signup()` function

2. **DestinationPage.tsx**
   - Weather API call in useEffect

3. **SearchPage.tsx**
   - Search API call in useEffect

4. **BookingPage.tsx**
   - Booking submission
   - File upload for documents

5. **ComplaintForm.tsx**
   - Complaint submission
   - Photo upload

6. **Dashboard Components**
   - Fetch user-specific data
   - Partner management actions
   - Admin approval actions

## Example API Call

```typescript
// Example: Login function in App.tsx
const login = async (email: string, password: string) => {
  const response = await fetch('https://your-backend-api.com/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });
  
  if (!response.ok) {
    throw new Error('Login failed');
  }
  
  const data = await response.json();
  setUser(data.user);
  localStorage.setItem('user', JSON.stringify(data.user));
  localStorage.setItem('token', data.token);
};
```

## Testing

Use tools like:
- Postman for API testing
- MongoDB Compass for database management
- Stripe Test Mode for payment testing

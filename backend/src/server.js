require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/database');
const errorHandler = require('./utils/errorHandler');

const app = express();

connectDB();

app.use(helmet());
app.use(cors({
  origin: [
    process.env.FRONTEND_URL || 'http://localhost:5173',
    'http://localhost:3000',
    'http://localhost:5173'
  ],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: 'Too many requests from this IP, please try again later.',
});

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: 'Too many authentication requests, please try again later.',
});

app.use('/api', limiter);
app.use('/api/auth', authLimiter);

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/users', require('./routes/user.routes'));
app.use('/api/destinations', require('./routes/destination.routes'));
app.use('/api/search', require('./routes/search.routes'));
app.use('/api/chatbot', require('./routes/chatbot.routes'));
app.use('/api/bookings', require('./routes/booking.routes'));
app.use('/api/complaints', require('./routes/complaint.routes'));
app.use('/api/jeep', require('./routes/jeep.routes'));
app.use('/api/locations', require('./routes/location.routes'));
app.use('/api/hotels', require('./routes/hotel.routes'));
app.use('/api/packages', require('./routes/package.routes'));

app.use(errorHandler);

const seedNaranHotels = require('./utils/seedNaranHotels');
const seedTransport = require('./utils/seedTransport');
const seedJeepDrivers = require('./utils/seedJeepDrivers');
const seedPackages = require('./utils/seedPackages');

const PORT = process.env.PORT || 5001;

const server = app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  await seedNaranHotels();
  await seedTransport();
  await seedJeepDrivers();
  await seedPackages();
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Please stop the other process or use a different port.`);
    process.exit(1);
  } else {
    throw error;
  }
});

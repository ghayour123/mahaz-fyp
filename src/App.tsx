import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { LoginPage } from './components/auth/LoginPage';
import { SignupPage } from './components/auth/SignupPage';
import { ForgotPasswordPage } from './components/auth/ForgotPasswordPage';
import { VerifyEmailPage } from './components/auth/VerifyEmailPage';
import { DestinationPage } from './components/destinations/DestinationPage';
import { SearchPage } from './components/search/SearchPage';
import { BookingPage } from './components/booking/BookingPage';
import { BookingConfirmationPage } from './components/booking/BookingConfirmationPage';
import { TravelerDashboard } from './components/dashboards/TravelerDashboard';
import { HotelPartnerDashboard } from './components/dashboards/HotelPartnerDashboard';
import { TransportPartnerDashboard } from './components/dashboards/TransportPartnerDashboard';
import { AdminDashboard } from './components/dashboards/AdminDashboard';
import { ComplaintForm } from './components/ComplaintForm';
import { ComplaintDetailPage } from './components/complaint/ComplaintDetailPage';
import { PartnerVerificationPage } from './components/partner/PartnerVerificationPage';
import { AnalyticsPage } from './components/admin/AnalyticsPage';
import { ChatBot } from './components/ChatBot';
import { ProfilePage } from './components/profile/ProfilePage';
import { AboutPage } from './components/pages/AboutPage';
import { HelpPage } from './components/pages/HelpPage';
import { PrivacyPage } from './components/pages/PrivacyPage';

export type UserRole = 'traveler' | 'hotel_partner' | 'transport_partner' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  approved?: boolean;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  logout: () => void;
  language: 'en' | 'ur';
  setLanguage: (lang: 'en' | 'ur') => void;
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState<'en' | 'ur'>('en');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';
    
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Login failed');
    }

    if (data.success && data.user && data.token) {
      setUser(data.user);
      localStorage.setItem('user', JSON.stringify(data.user));
      localStorage.setItem('token', data.token);
    } else {
      throw new Error('Invalid response from server');
    }
  };

  const signup = async (name: string, email: string, password: string, role: UserRole) => {
    const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';
    
    const response = await fetch(`${API_URL}/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, password, role }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Signup failed');
    }

    if (!data.success) {
      throw new Error(data.message || 'Signup failed');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const authContext: AuthContextType = {
    user,
    login,
    signup,
    logout,
    language,
    setLanguage
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-gray-50">
        <Header authContext={authContext} />
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage authContext={authContext} />} />
            <Route path="/login" element={!user ? <LoginPage authContext={authContext} /> : <Navigate to="/" />} />
            <Route path="/signup" element={!user ? <SignupPage authContext={authContext} /> : <Navigate to="/" />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage authContext={authContext} />} />
            <Route path="/verify-email" element={<VerifyEmailPage authContext={authContext} />} />
            <Route path="/destination/:slug" element={<DestinationPage authContext={authContext} />} />
            <Route path="/search" element={<SearchPage authContext={authContext} />} />
            <Route path="/booking/:type/:id" element={<BookingPage authContext={authContext} />} />
            <Route path="/booking-confirmation/:type/:id" element={<BookingConfirmationPage authContext={authContext} />} />
            <Route path="/complaint" element={<ComplaintForm authContext={authContext} />} />
            <Route path="/complaint-detail/:id" element={<ComplaintDetailPage authContext={authContext} />} />
            
            {/* Protected Routes */}
            <Route 
              path="/dashboard" 
              element={
                user ? (
                  user.role === 'traveler' ? <TravelerDashboard authContext={authContext} /> :
                  user.role === 'hotel_partner' ? <HotelPartnerDashboard authContext={authContext} /> :
                  user.role === 'transport_partner' ? <TransportPartnerDashboard authContext={authContext} /> :
                  user.role === 'admin' ? <AdminDashboard authContext={authContext} /> :
                  <Navigate to="/" />
                ) : <Navigate to="/login" />
              } 
            />
            <Route path="/profile" element={<ProfilePage authContext={authContext} />} />
            <Route path="/about" element={<AboutPage authContext={authContext} />} />
            <Route path="/help" element={<HelpPage authContext={authContext} />} />
            <Route path="/privacy" element={<PrivacyPage authContext={authContext} />} />
            <Route path="/partner-verification" element={<PartnerVerificationPage authContext={authContext} />} />
            <Route path="/analytics" element={<AnalyticsPage authContext={authContext} />} />
          </Routes>
        </main>

        <Footer authContext={authContext} />
        <ChatBot authContext={authContext} />
      </div>
    </Router>
  );
}
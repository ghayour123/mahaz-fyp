import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Mountain, ArrowLeft } from 'lucide-react';
import { AuthContextType } from '../../App';

interface ForgotPasswordPageProps {
  authContext: AuthContextType;
}

export function ForgotPasswordPage({ authContext }: ForgotPasswordPageProps) {
  const [email, setEmail] = useState('');
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const { language } = authContext;

  const translations = {
    en: {
      title: 'Reset Password',
      subtitle: 'Enter your email to receive a password reset link',
      email: 'Email Address',
      send: 'Send Reset Link',
      back: 'Back to Login',
      success: 'Password reset email sent! Check your inbox.',
      info: 'You will receive an email with a secure link to reset your password.'
    },
    ur: {
      title: 'پاس ورڈ ری سیٹ کریں',
      subtitle: 'پاس ورڈ ری سیٹ لنک وصول کرنے کے لیے اپنا ای میل درج کریں',
      email: 'ای میل ایڈریس',
      send: 'ری سیٹ لنک بھیجیں',
      back: 'لاگ ان پر واپس',
      success: 'پاس ورڈ ری سیٹ ای میل بھیجی گئی! اپنا ان باکس چیک کریں۔',
      info: 'آپ کو اپنا پاس ورڈ ری سیٹ کرنے کے لیے ایک محفوظ لنک کے ساتھ ای میل موصول ہوگی۔'
    }
  };

  const t = translations[language];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_URL}/auth/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSuccess(true);
      } else {
        throw new Error(data.message || 'Failed to send reset email');
      }
    } catch (error) {
      console.error('Forgot password error:', error);
      alert(language === 'en' ? 'Failed to send reset email. Please try again.' : 'ری سیٹ ای میل بھیجنے میں ناکام۔ براہ کرم دوبارہ کوشش کریں۔');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-gray-100 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-emerald-600">
            <Mountain className="w-10 h-10" />
            <span className="text-2xl">Northern Pakistan Tours</span>
          </Link>
        </div>

        {/* Reset Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl mb-2">{t.title}</h1>
            <p className="text-gray-600">{t.subtitle}</p>
          </div>

          {success ? (
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-emerald-600" />
              </div>
              <p className="text-emerald-600 mb-6">{t.success}</p>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700"
              >
                <ArrowLeft className="w-4 h-4" />
                {t.back}
              </Link>
            </div>
          ) : (
            <>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Email */}
                <div>
                  <label className="block text-sm mb-2 text-gray-700">{t.email}</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-800">
                  {t.info}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Sending...' : t.send}
                </button>
              </form>

              {/* Back to Login */}
              <div className="mt-6 text-center">
                <Link
                  to="/login"
                  className="inline-flex items-center gap-2 text-sm text-emerald-600 hover:text-emerald-700"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t.back}
                </Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

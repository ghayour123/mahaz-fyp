import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { CheckCircle, XCircle, Mail, Loader2, ArrowRight } from 'lucide-react';
import { AuthContextType } from '../../App';

interface VerifyEmailPageProps {
  authContext: AuthContextType;
}

export function VerifyEmailPage({ authContext }: VerifyEmailPageProps) {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState<'loading' | 'success' | 'error' | 'expired'>('loading');
  const [resending, setResending] = useState(false);
  const [resent, setResent] = useState(false);
  const { language } = authContext;

  const token = searchParams.get('token');
  const email = searchParams.get('email');

  useEffect(() => {
    if (token) {
      verifyEmail(token);
    } else {
      setStatus('error');
    }
  }, [token]);

  const verifyEmail = async (verificationToken: string) => {
    try {
      const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';
      const response = await fetch(`${API_URL}/auth/verify-email`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: verificationToken })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
      } else {
        setStatus('expired');
      }
    } catch (error) {
      console.error('Verification error:', error);
      setStatus('error');
    }
  };

  const handleResendEmail = async () => {
    if (!email) return;
    
    setResending(true);
    try {
      const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';
      await fetch(`${API_URL}/auth/resend-verification`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      
      setResent(true);
    } catch (error) {
      console.error('Resend error:', error);
    } finally {
      setResending(false);
    }
  };

  const t = {
    verifying: language === 'en' ? 'Verifying Your Email' : 'آپ کی ای میل کی تصدیق',
    pleaseWait: language === 'en' ? 'Please wait while we verify your email address...' : 'براہ کرم انتظار کریں جب تک ہم آپ کی ای میل کی تصدیق کرتے ہیں...',
    success: language === 'en' ? 'Email Verified Successfully!' : 'ای میل کامیابی سے تصدیق شدہ!',
    successMsg: language === 'en' 
      ? 'Your email has been verified. You can now access all features of your account.'
      : 'آپ کی ای میل کی تصدیق ہو گئی ہے۔ اب آپ اپنے اکاؤنٹ کی تمام خصوصیات تک رسائی حاصل کر سکتے ہیں۔',
    goToLogin: language === 'en' ? 'Go to Login' : 'لاگ ان پر جائیں',
    goToDashboard: language === 'en' ? 'Go to Dashboard' : 'ڈیش بورڈ پر جائیں',
    error: language === 'en' ? 'Verification Failed' : 'تصدیق ناکام',
    errorMsg: language === 'en'
      ? 'We could not verify your email. The link may be invalid or broken.'
      : 'ہم آپ کی ای میل کی تصدیق نہیں کر سکے۔ لنک غلط یا ٹوٹا ہوا ہو سکتا ہے۔',
    expired: language === 'en' ? 'Link Expired' : 'لنک ختم ہو گیا',
    expiredMsg: language === 'en'
      ? 'This verification link has expired. Please request a new one.'
      : 'یہ تصدیقی لنک ختم ہو گیا ہے۔ براہ کرم نیا لنک طلب کریں۔',
    resend: language === 'en' ? 'Resend Verification Email' : 'تصدیقی ای میل دوبارہ بھیجیں',
    resent: language === 'en' ? 'Email Sent!' : 'ای میل بھیج دی گئی!',
    resentMsg: language === 'en'
      ? 'Please check your inbox for the verification email.'
      : 'براہ کرم تصدیقی ای میل کے لیے اپنا ان باکس چیک کریں۔',
    backToHome: language === 'en' ? 'Back to Home' : 'ہوم پر واپس',
    contactSupport: language === 'en' ? 'Contact Support' : 'سپورٹ سے رابطہ کریں'
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full">
        {/* Loading State */}
        {status === 'loading' && (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Loader2 className="w-8 h-8 text-emerald-600 animate-spin" />
            </div>
            <h1 className="text-2xl mb-3">{t.verifying}</h1>
            <p className="text-gray-600">{t.pleaseWait}</p>
          </div>
        )}

        {/* Success State */}
        {status === 'success' && (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            </div>
            <h1 className="text-2xl mb-3 text-emerald-600">{t.success}</h1>
            <p className="text-gray-600 mb-8">{t.successMsg}</p>
            
            <div className="space-y-3">
              {authContext.user ? (
                <button
                  onClick={() => navigate('/dashboard')}
                  className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                >
                  {t.goToDashboard}
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={() => navigate('/login')}
                  className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                >
                  {t.goToLogin}
                  <ArrowRight className="w-4 h-4" />
                </button>
              )}
              
              <Link
                to="/"
                className="block w-full py-3 border-2 border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {t.backToHome}
              </Link>
            </div>
          </div>
        )}

        {/* Error State */}
        {status === 'error' && (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <XCircle className="w-8 h-8 text-red-600" />
            </div>
            <h1 className="text-2xl mb-3 text-red-600">{t.error}</h1>
            <p className="text-gray-600 mb-8">{t.errorMsg}</p>
            
            <div className="space-y-3">
              <Link
                to="/help"
                className="block w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
              >
                {t.contactSupport}
              </Link>
              
              <Link
                to="/"
                className="block w-full py-3 border-2 border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {t.backToHome}
              </Link>
            </div>
          </div>
        )}

        {/* Expired State */}
        {status === 'expired' && (
          <div className="bg-white rounded-2xl shadow-xl p-8 text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Mail className="w-8 h-8 text-yellow-600" />
            </div>
            <h1 className="text-2xl mb-3 text-yellow-600">{t.expired}</h1>
            <p className="text-gray-600 mb-8">{t.expiredMsg}</p>
            
            {resent ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-4 mb-6">
                <p className="text-emerald-700">{t.resentMsg}</p>
              </div>
            ) : null}
            
            <div className="space-y-3">
              {email && (
                <button
                  onClick={handleResendEmail}
                  disabled={resending || resent}
                  className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {resending ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {language === 'en' ? 'Sending...' : 'بھیجا جا رہا ہے...'}
                    </>
                  ) : resent ? (
                    t.resent
                  ) : (
                    t.resend
                  )}
                </button>
              )}
              
              <Link
                to="/"
                className="block w-full py-3 border-2 border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {t.backToHome}
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

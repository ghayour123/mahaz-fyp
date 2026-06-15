import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, User, Mountain, Check } from 'lucide-react';
import { AuthContextType, UserRole } from '../../App';

interface SignupPageProps {
  authContext: AuthContextType;
}

export function SignupPage({ authContext }: SignupPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [role, setRole] = useState<UserRole>('traveler');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { language } = authContext;

  const translations = {
    en: {
      title: 'Create Account',
      subtitle: 'Join us to explore Northern Pakistan',
      name: 'Full Name',
      email: 'Email Address',
      password: 'Password',
      confirmPassword: 'Confirm Password',
      role: 'Account Type',
      traveler: 'Traveler',
      hotelPartner: 'Hotel Partner',
      transportPartner: 'Transport Partner',
      signup: 'Create Account',
      haveAccount: 'Already have an account?',
      login: 'Sign in',
      passwordRules: 'Password Requirements:',
      rule1: 'At least 8 characters',
      rule2: 'One uppercase letter',
      rule3: 'One number',
      rule4: 'One special character',
      partnerNote: 'Partner accounts require admin approval',
      travelerNote: 'Traveler accounts are activated immediately'
    },
    ur: {
      title: 'اکاؤنٹ بنائیں',
      subtitle: 'شمالی پاکستان کی تلاش کے لیے ہمارے ساتھ شامل ہوں',
      name: 'پورا نام',
      email: 'ای میل ایڈریس',
      password: 'پاس ورڈ',
      confirmPassword: 'پاس ورڈ کی تصدیق کریں',
      role: 'اکاؤنٹ کی قسم',
      traveler: 'سیاح',
      hotelPartner: 'ہوٹل پارٹنر',
      transportPartner: 'ٹرانسپورٹ پارٹنر',
      signup: 'اکاؤنٹ بنائیں',
      haveAccount: 'پہلے سے اکاؤنٹ ہے؟',
      login: 'سائن ان کریں',
      passwordRules: 'پاس ورڈ کی ضروریات:',
      rule1: 'کم از کم 8 حروف',
      rule2: 'ایک بڑا حرف',
      rule3: 'ایک نمبر',
      rule4: 'ایک خاص کردار',
      partnerNote: 'پارٹنر اکاؤنٹس کو ایڈمن کی منظوری درکار ہے',
      travelerNote: 'سیاح اکاؤنٹس فوری طور پر فعال ہو جاتے ہیں'
    }
  };

  const t = translations[language];

  const validatePassword = (pass: string) => {
    const rules = {
      length: pass.length >= 8,
      uppercase: /[A-Z]/.test(pass),
      number: /[0-9]/.test(pass),
      special: /[!@#$%^&*]/.test(pass)
    };
    return rules;
  };

  const passwordRules = validatePassword(password);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!Object.values(passwordRules).every(rule => rule)) {
      setError('Password does not meet requirements');
      return;
    }

    setLoading(true);

    try {
      // TODO: Replace with your backend API call
      await authContext.signup(name, email, password, role);
      
      if (role === 'traveler') {
        setSuccess('Account created successfully!');
        setTimeout(() => navigate('/dashboard'), 1500);
      } else {
        setSuccess('Account created! Waiting for admin approval.');
        setTimeout(() => navigate('/login'), 2000);
      }
    } catch (err) {
      setError('Failed to create account. Email may already be in use.');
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

        {/* Signup Card */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl mb-2">{t.title}</h1>
            <p className="text-gray-600">{t.subtitle}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {success && (
              <div className="bg-emerald-50 text-emerald-600 px-4 py-3 rounded-lg text-sm">
                {success}
              </div>
            )}

            {/* Name */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">{t.name}</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  placeholder="John Doe"
                />
              </div>
            </div>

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

            {/* Role Selection */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">{t.role}</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as UserRole)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="traveler">{t.traveler}</option>
                <option value="hotel_partner">{t.hotelPartner}</option>
                <option value="transport_partner">{t.transportPartner}</option>
              </select>
              <p className="text-xs text-gray-500 mt-1">
                {role === 'traveler' ? t.travelerNote : t.partnerNote}
              </p>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">{t.password}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">{t.confirmPassword}</label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  placeholder="••••••••"
                />
              </div>
            </div>

            {/* Password Requirements */}
            {password && (
              <div className="bg-gray-50 p-4 rounded-lg">
                <p className="text-sm text-gray-700 mb-2">{t.passwordRules}</p>
                <div className="space-y-1 text-sm">
                  <div className={`flex items-center gap-2 ${passwordRules.length ? 'text-emerald-600' : 'text-gray-500'}`}>
                    <Check className="w-4 h-4" />
                    <span>{t.rule1}</span>
                  </div>
                  <div className={`flex items-center gap-2 ${passwordRules.uppercase ? 'text-emerald-600' : 'text-gray-500'}`}>
                    <Check className="w-4 h-4" />
                    <span>{t.rule2}</span>
                  </div>
                  <div className={`flex items-center gap-2 ${passwordRules.number ? 'text-emerald-600' : 'text-gray-500'}`}>
                    <Check className="w-4 h-4" />
                    <span>{t.rule3}</span>
                  </div>
                  <div className={`flex items-center gap-2 ${passwordRules.special ? 'text-emerald-600' : 'text-gray-500'}`}>
                    <Check className="w-4 h-4" />
                    <span>{t.rule4}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creating...' : t.signup}
            </button>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center text-sm">
            <span className="text-gray-600">{t.haveAccount} </span>
            <Link to="/login" className="text-emerald-600 hover:text-emerald-700">
              {t.login}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

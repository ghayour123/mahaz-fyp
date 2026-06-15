import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Mountain, User, Globe, LogOut } from 'lucide-react';
import { useState } from 'react';
import { AuthContextType } from '../App';

interface HeaderProps {
  authContext: AuthContextType;
}

export function Header({ authContext }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { user, logout, language, setLanguage } = authContext;

  const translations = {
    en: {
      home: 'Home',
      destinations: 'Destinations',
      search: 'Search & Book',
      complaint: 'File Complaint',
      dashboard: 'Dashboard',
      login: 'Login',
      signup: 'Sign Up',
      logout: 'Logout'
    },
    ur: {
      home: 'ہوم',
      destinations: 'منزلیں',
      search: 'تلاش اور بکنگ',
      complaint: 'شکایت درج کریں',
      dashboard: 'ڈیش بورڈ',
      login: 'لاگ ان',
      signup: 'سائن اپ',
      logout: 'لاگ آؤٹ'
    }
  };

  const t = translations[language];

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-emerald-600">
            <Mountain className="w-8 h-8" />
            <span className="text-xl">Northern Pakistan Tours</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-700 hover:text-emerald-600 transition-colors">
              {t.home}
            </Link>
            <Link to="/destination/naran" className="text-gray-700 hover:text-emerald-600 transition-colors">
              {t.destinations}
            </Link>
            <Link to="/search" className="text-gray-700 hover:text-emerald-600 transition-colors">
              {t.search}
            </Link>
            <Link to="/complaint" className="text-gray-700 hover:text-emerald-600 transition-colors">
              {t.complaint}
            </Link>
            
            {user && (
              <Link to="/dashboard" className="text-gray-700 hover:text-emerald-600 transition-colors">
                {t.dashboard}
              </Link>
            )}
          </div>

          {/* Right side actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'ur' : 'en')}
              className="flex items-center gap-1 px-3 py-1.5 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span className="text-sm">{language === 'en' ? 'اردو' : 'English'}</span>
            </button>

            {user ? (
              <div className="flex items-center gap-3">
                <Link 
                  to="/profile"
                  className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors"
                >
                  <User className="w-4 h-4 text-emerald-600" />
                  <span className="text-sm text-emerald-900">{user.name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  {t.logout}
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  {t.login}
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                >
                  {t.signup}
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                {t.home}
              </Link>
              <Link
                to="/destination/naran"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                {t.destinations}
              </Link>
              <Link
                to="/search"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                {t.search}
              </Link>
              <Link
                to="/complaint"
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                {t.complaint}
              </Link>
              
              {user && (
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                >
                  {t.dashboard}
                </Link>
              )}

              <div className="border-t my-2"></div>

              <button
                onClick={() => {
                  setLanguage(language === 'en' ? 'ur' : 'en');
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                <Globe className="w-4 h-4" />
                {language === 'en' ? 'اردو' : 'English'}
              </button>

              {user ? (
                <>
                  <div className="px-4 py-2 bg-emerald-50 rounded-lg mx-2">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-emerald-600" />
                      <span className="text-sm text-emerald-900">{user.name}</span>
                    </div>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                  >
                    <LogOut className="w-4 h-4" />
                    {t.logout}
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
                  >
                    {t.login}
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                  >
                    {t.signup}
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
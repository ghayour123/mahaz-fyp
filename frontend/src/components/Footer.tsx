import { Link } from 'react-router-dom';
import { Mountain, Mail, Phone, MapPin, Facebook, Twitter, Instagram } from 'lucide-react';
import { AuthContextType } from '../App';

interface FooterProps {
  authContext: AuthContextType;
}

export function Footer({ authContext }: FooterProps) {
  const { language } = authContext;

  const translations = {
    en: {
      about: 'About Us',
      aboutText: 'Your trusted partner for exploring the beautiful Northern areas of Pakistan.',
      quickLinks: 'Quick Links',
      destinations: 'Destinations',
      search: 'Search & Book',
      complaint: 'File Complaint',
      emergency: 'Emergency Contacts',
      police: 'Police: 15',
      ambulance: 'Ambulance: 1122',
      tourism: 'Tourism Helpline: 051-111-888-500',
      contact: 'Contact Us',
      rights: '© 2025 Northern Pakistan Tours. All rights reserved.'
    },
    ur: {
      about: 'ہمارے بارے میں',
      aboutText: 'پاکستان کے خوبصورت شمالی علاقوں کی تلاش کے لیے آپ کا قابل اعتماد ساتھی۔',
      quickLinks: 'فوری لنکس',
      destinations: 'منزلیں',
      search: 'تلاش اور بک کریں',
      complaint: 'شکایت درج کریں',
      emergency: 'ہنگامی رابطے',
      police: 'پولیس: 15',
      ambulance: 'ایمبولینس: 1122',
      tourism: 'ٹورزم ہیلپ لائن: 051-111-888-500',
      contact: 'ہم سے رابطہ کریں',
      rights: '© 2025 شمالی پاکستان ٹورز۔ تمام حقوق محفوظ ہیں۔'
    }
  };

  const t = translations[language];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 text-emerald-500 mb-4">
              <Mountain className="w-6 h-6" />
              <span className="text-lg">Northern Pakistan Tours</span>
            </div>
            <p className="text-sm text-gray-400">{t.aboutText}</p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="hover:text-emerald-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-emerald-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-emerald-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-4">{t.quickLinks}</h3>
            <div className="flex flex-col gap-2 text-sm">
              <Link to="/destination/naran" className="hover:text-emerald-500 transition-colors">
                {t.destinations}
              </Link>
              <Link to="/search" className="hover:text-emerald-500 transition-colors">
                {t.search}
              </Link>
              <Link to="/complaint" className="hover:text-emerald-500 transition-colors">
                {t.complaint}
              </Link>
              <Link to="/about" className="hover:text-emerald-500 transition-colors">
                {language === 'en' ? 'About Us' : 'ہمارے بارے میں'}
              </Link>
              <Link to="/help" className="hover:text-emerald-500 transition-colors">
                {language === 'en' ? 'Help' : 'مدد'}
              </Link>
              <Link to="/privacy" className="hover:text-emerald-500 transition-colors">
                {language === 'en' ? 'Privacy Policy' : 'رازداری کی پالیسی'}
              </Link>
            </div>
          </div>

          {/* Emergency Contacts */}
          <div>
            <h3 className="text-white mb-4">{t.emergency}</h3>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-red-500" />
                <span>{t.police}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-red-500" />
                <span>{t.ambulance}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-500" />
                <span className="text-xs">{t.tourism}</span>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white mb-4">{t.contact}</h3>
            <div className="flex flex-col gap-2 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <span>info@northernpaktours.pk</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span>+92 300 1234567</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>Islamabad, Pakistan</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          {t.rights}
        </div>
      </div>
    </footer>
  );
}

function Shield({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
      />
    </svg>
  );
}
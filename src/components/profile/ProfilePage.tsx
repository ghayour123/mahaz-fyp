import { useState } from 'react';
import { User, Mail, Phone, MapPin, Camera, Save, Lock, Bell } from 'lucide-react';
import { AuthContextType } from '../../App';

interface ProfilePageProps {
  authContext: AuthContextType;
}

export function ProfilePage({ authContext }: ProfilePageProps) {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: authContext.user?.name || '',
    email: authContext.user?.email || '',
    phone: '+92 300 1234567',
    address: 'Islamabad, Pakistan',
    cnic: '12345-1234567-1',
    emergencyContact: '+92 300 7654321',
    emergencyName: 'Emergency Contact'
  });
  const [notifications, setNotifications] = useState({
    emailBooking: true,
    emailPromotions: false,
    smsBooking: true,
    smsReminders: true
  });
  const { language } = authContext;

  const t = {
    title: language === 'en' ? 'My Profile' : 'میری پروفائل',
    personalInfo: language === 'en' ? 'Personal Information' : 'ذاتی معلومات',
    name: language === 'en' ? 'Full Name' : 'پورا نام',
    email: language === 'en' ? 'Email' : 'ای میل',
    phone: language === 'en' ? 'Phone Number' : 'فون نمبر',
    address: language === 'en' ? 'Address' : 'پتہ',
    cnic: language === 'en' ? 'CNIC Number' : 'شناختی کارڈ نمبر',
    emergency: language === 'en' ? 'Emergency Contact' : 'ہنگامی رابطہ',
    emergencyName: language === 'en' ? 'Emergency Contact Name' : 'ہنگامی رابطے کا نام',
    emergencyPhone: language === 'en' ? 'Emergency Phone' : 'ہنگامی فون',
    security: language === 'en' ? 'Security' : 'سیکیورٹی',
    changePassword: language === 'en' ? 'Change Password' : 'پاس ورڈ تبدیل کریں',
    notifications: language === 'en' ? 'Notification Preferences' : 'اطلاعات کی ترجیحات',
    emailBooking: language === 'en' ? 'Email for booking confirmations' : 'بکنگ کی تصدیق کے لیے ای میل',
    emailPromotions: language === 'en' ? 'Promotional emails' : 'تشہیری ای میلز',
    smsBooking: language === 'en' ? 'SMS for booking updates' : 'بکنگ اپ ڈیٹس کے لیے ایس ایم ایس',
    smsReminders: language === 'en' ? 'SMS reminders' : 'یاد دہانی کے ایس ایم ایس',
    edit: language === 'en' ? 'Edit Profile' : 'پروفائل میں ترمیم کریں',
    save: language === 'en' ? 'Save Changes' : 'تبدیلیاں محفوظ کریں',
    cancel: language === 'en' ? 'Cancel' : 'منسوخ کریں',
    photoUpload: language === 'en' ? 'Upload Photo' : 'تصویر اپ لوڈ کریں'
  };

  const handleSave = () => {
    // TODO: Save to backend
    setEditing(false);
    console.log('Profile updated:', profile);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl mb-8">{t.title}</h1>

        <div className="grid gap-6">
          {/* Profile Picture */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="flex items-center gap-6">
              <div className="relative">
                <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center">
                  <User className="w-12 h-12 text-emerald-600" />
                </div>
                <button className="absolute bottom-0 right-0 w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white hover:bg-emerald-700">
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <div>
                <h2 className="text-xl mb-1">{profile.name}</h2>
                <p className="text-gray-600">{authContext.user?.role.replace('_', ' ')}</p>
              </div>
            </div>
          </div>

          {/* Personal Information */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl">{t.personalInfo}</h2>
              {!editing ? (
                <button
                  onClick={() => setEditing(true)}
                  className="px-4 py-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                >
                  {t.edit}
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditing(false)}
                    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    {t.cancel}
                  </button>
                  <button
                    onClick={handleSave}
                    className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                  >
                    <Save className="w-4 h-4" />
                    {t.save}
                  </button>
                </div>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-2">{t.name}</label>
                <input
                  type="text"
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">{t.email}</label>
                <input
                  type="email"
                  value={profile.email}
                  onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">{t.phone}</label>
                <input
                  type="tel"
                  value={profile.phone}
                  onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">{t.cnic}</label>
                <input
                  type="text"
                  value={profile.cnic}
                  onChange={(e) => setProfile({ ...profile, cnic: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:bg-gray-50"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm mb-2">{t.address}</label>
                <input
                  type="text"
                  value={profile.address}
                  onChange={(e) => setProfile({ ...profile, address: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:bg-gray-50"
                />
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-2xl mb-6">{t.emergency}</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm mb-2">{t.emergencyName}</label>
                <input
                  type="text"
                  value={profile.emergencyName}
                  onChange={(e) => setProfile({ ...profile, emergencyName: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">{t.emergencyPhone}</label>
                <input
                  type="tel"
                  value={profile.emergencyContact}
                  onChange={(e) => setProfile({ ...profile, emergencyContact: e.target.value })}
                  disabled={!editing}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:bg-gray-50"
                />
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-2xl mb-6">{t.security}</h2>
            <button className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Lock className="w-5 h-5" />
              {t.changePassword}
            </button>
          </div>

          {/* Notification Preferences */}
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-2xl mb-6 flex items-center gap-2">
              <Bell className="w-6 h-6" />
              {t.notifications}
            </h2>
            <div className="space-y-4">
              <label className="flex items-center justify-between cursor-pointer">
                <span>{t.emailBooking}</span>
                <input
                  type="checkbox"
                  checked={notifications.emailBooking}
                  onChange={(e) => setNotifications({ ...notifications, emailBooking: e.target.checked })}
                  className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-600"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{t.emailPromotions}</span>
                <input
                  type="checkbox"
                  checked={notifications.emailPromotions}
                  onChange={(e) => setNotifications({ ...notifications, emailPromotions: e.target.checked })}
                  className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-600"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{t.smsBooking}</span>
                <input
                  type="checkbox"
                  checked={notifications.smsBooking}
                  onChange={(e) => setNotifications({ ...notifications, smsBooking: e.target.checked })}
                  className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-600"
                />
              </label>
              <label className="flex items-center justify-between cursor-pointer">
                <span>{t.smsReminders}</span>
                <input
                  type="checkbox"
                  checked={notifications.smsReminders}
                  onChange={(e) => setNotifications({ ...notifications, smsReminders: e.target.checked })}
                  className="w-5 h-5 text-emerald-600 rounded focus:ring-emerald-600"
                />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

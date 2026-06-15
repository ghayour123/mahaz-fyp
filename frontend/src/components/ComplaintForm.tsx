import { useState, useEffect } from 'react';
import { MapPin, Upload, Send, CheckCircle, AlertTriangle, Phone } from 'lucide-react';
import { AuthContextType } from '../App';

interface ComplaintFormProps {
  authContext: AuthContextType;
}

export function ComplaintForm({ authContext }: ComplaintFormProps) {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [complaint, setComplaint] = useState({
    title: '',
    description: '',
    category: 'tourism_police',
    photo: null as File | null
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [gettingLocation, setGettingLocation] = useState(false);
  const { language } = authContext;

  const t = {
    title: language === 'en' ? 'File a Complaint' : 'شکایت درج کریں',
    subtitle: language === 'en' 
      ? 'Report safety concerns or issues with GPS location tracking'
      : 'جی پی ایس لوکیشن ٹریکنگ کے ساتھ حفاظتی خدشات یا مسائل کی اطلاع دیں',
    complaintTitle: language === 'en' ? 'Complaint Title' : 'شکایت کا عنوان',
    description: language === 'en' ? 'Description' : 'تفصیل',
    category: language === 'en' ? 'Category' : 'زمرہ',
    tourismPolice: language === 'en' ? 'Tourism Police' : 'ٹورازم پولیس',
    trafficPolice: language === 'en' ? 'Traffic Police' : 'ٹریفک پولیس',
    generalPolice: language === 'en' ? 'General Police' : 'جنرل پولیس',
    other: language === 'en' ? 'Other' : 'دیگر',
    emergencyCall: language === 'en' ? 'Emergency Call' : 'ہنگامی کال',
    callNow: language === 'en' ? 'Call Now' : 'ابھی کال کریں',
    getLocation: language === 'en' ? 'Get Current Location' : 'موجودہ مقام حاصل کریں',
    locationObtained: language === 'en' ? 'Location Obtained' : 'مقام حاصل ہو گیا',
    uploadPhoto: language === 'en' ? 'Upload Photo (Optional)' : 'تصویر اپ لوڈ کریں (اختیاری)',
    submit: language === 'en' ? 'Submit Complaint' : 'شکایت جمع کروائیں',
    success: language === 'en' ? 'Complaint Submitted!' : 'شکایت جمع ہو گئی!',
    successMsg: language === 'en'
      ? 'Your complaint has been forwarded to local authorities and tourism department.'
      : 'آپ کی شکایت مقامی حکام اور سیاحتی محکمے کو بھیج دی گئی ہے۔',
    close: language === 'en' ? 'Close' : 'بند کریں',
    locationNote: language === 'en'
      ? 'GPS location is required for complaint processing. This helps authorities respond faster.'
      : 'شکایت کی کارروائی کے لیے جی پی ایس کا مقام ضروری ہے۔ یہ حکام کو تیزی سے جواب دینے میں مدد کرتا ہے۔'
  };

  const getLocation = () => {
    setGettingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setGettingLocation(false);
        },
        (error) => {
          console.error('Error getting location:', error);
          setGettingLocation(false);
          alert(language === 'en' 
            ? 'Unable to get location. Please enable location services.'
            : 'مقام حاصل کرنے میں ناکام۔ براہ کرم لوکیشن سروسز فعال کریں۔');
        }
      );
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setComplaint({ ...complaint, photo: e.target.files[0] });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!location) {
      alert(language === 'en' 
        ? 'Please obtain GPS location before submitting'
        : 'جمع کرانے سے پہلے براہ کرم جی پی ایس کا مقام حاصل کریں');
      return;
    }

    setLoading(true);

    try {
      const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';
      const token = localStorage.getItem('token');
      
      const formData = new FormData();
      formData.append('title', complaint.title);
      formData.append('description', complaint.description);
      formData.append('category', complaint.category);
      formData.append('location[lat]', location.lat.toString());
      formData.append('location[lng]', location.lng.toString());
      if (complaint.photo) {
        formData.append('photo', complaint.photo);
      }
      
      if (!authContext.user) {
        const guestInfo = {
          name: (document.getElementById('guest-name') as HTMLInputElement)?.value || '',
          phone: (document.getElementById('guest-phone') as HTMLInputElement)?.value || '',
          email: (document.getElementById('guest-email') as HTMLInputElement)?.value || '',
        };
        formData.append('guestInfo', JSON.stringify(guestInfo));
      }

      const headers: HeadersInit = {};
      if (token) {
        headers['Authorization'] = `Bearer ${token}`;
      }
      
      const response = await fetch(`${API_URL}/complaints`, {
        method: 'POST',
        headers,
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setSubmitted(true);
      } else {
        throw new Error(data.message || 'Failed to submit complaint');
      }
    } catch (error) {
      console.error('Complaint submission error:', error);
      alert(language === 'en' ? 'Failed to submit complaint. Please try again.' : 'شکایت جمع کرانے میں ناکام۔ براہ کرم دوبارہ کوشش کریں۔');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-2xl mb-4">{t.success}</h2>
          <p className="text-gray-600 mb-6">{t.successMsg}</p>
          <button
            onClick={() => {
              setSubmitted(false);
              setComplaint({ title: '', description: '', category: 'tourism_police', photo: null });
              setLocation(null);
            }}
            className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
          >
            {t.close}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl mb-2">{t.title}</h1>
          <p className="text-gray-600">{t.subtitle}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-4">{t.emergencyCall}</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                type="button"
                onClick={() => window.location.href = 'tel:15'}
                className="flex items-center justify-center gap-2 py-3 px-4 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>{t.tourismPolice}</span>
              </button>
              <button
                type="button"
                onClick={() => window.location.href = 'tel:1915'}
                className="flex items-center justify-center gap-2 py-3 px-4 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>{t.trafficPolice}</span>
              </button>
              <button
                type="button"
                onClick={() => window.location.href = 'tel:15'}
                className="flex items-center justify-center gap-2 py-3 px-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>{t.generalPolice}</span>
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {!authContext.user && (
              <>
                <div>
                  <label className="block text-sm mb-2">{language === 'en' ? 'Name' : 'نام'}</label>
                  <input
                    id="guest-name"
                    type="text"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">{language === 'en' ? 'Phone' : 'فون'}</label>
                  <input
                    id="guest-phone"
                    type="tel"
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">{language === 'en' ? 'Email' : 'ای میل'}</label>
                  <input
                    id="guest-email"
                    type="email"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  />
                </div>
              </>
            )}

            {/* GPS Location */}
            <div>
              <div className="bg-blue-50 p-4 rounded-lg mb-4 text-sm text-blue-800 flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <span>{t.locationNote}</span>
              </div>

              <button
                type="button"
                onClick={getLocation}
                disabled={gettingLocation || !!location}
                className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 transition-colors ${
                  location
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                <MapPin className="w-5 h-5" />
                {gettingLocation 
                  ? (language === 'en' ? 'Getting location...' : 'مقام حاصل کیا جا رہا ہے...')
                  : location 
                    ? `${t.locationObtained} (${location.lat.toFixed(4)}, ${location.lng.toFixed(4)})`
                    : t.getLocation}
              </button>
            </div>

            {/* Category */}
            <div>
              <label className="block text-sm mb-2">{t.category}</label>
              <select
                value={complaint.category}
                onChange={(e) => setComplaint({ ...complaint, category: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              >
                <option value="tourism_police">{t.tourismPolice}</option>
                <option value="traffic_police">{t.trafficPolice}</option>
                <option value="general_police">{t.generalPolice}</option>
                <option value="other">{t.other}</option>
              </select>
            </div>

            {/* Title */}
            <div>
              <label className="block text-sm mb-2">{t.complaintTitle}</label>
              <input
                type="text"
                value={complaint.title}
                onChange={(e) => setComplaint({ ...complaint, title: e.target.value })}
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                placeholder={language === 'en' ? 'Brief summary of the issue' : 'مسئلے کا مختصر خلاصہ'}
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm mb-2">{t.description}</label>
              <textarea
                value={complaint.description}
                onChange={(e) => setComplaint({ ...complaint, description: e.target.value })}
                required
                rows={5}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                placeholder={language === 'en' ? 'Detailed description of the complaint' : 'شکایت کی تفصیلی وضاحت'}
              />
            </div>

            {/* Photo Upload */}
            <div>
              <label className="block text-sm mb-2">{t.uploadPhoto}</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                  id="photo-upload"
                />
                <label
                  htmlFor="photo-upload"
                  className="cursor-pointer text-emerald-600 hover:text-emerald-700"
                >
                  {complaint.photo 
                    ? complaint.photo.name 
                    : (language === 'en' ? 'Click to upload photo' : 'تصویر اپ لوڈ کرنے کے لیے کلک کریں')}
                </label>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading || !location}
              className="w-full py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Send className="w-5 h-5" />
              {loading ? (language === 'en' ? 'Submitting...' : 'جمع کرایا جا رہا ہے...') : t.submit}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

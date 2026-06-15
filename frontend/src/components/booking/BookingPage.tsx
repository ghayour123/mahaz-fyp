import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, CreditCard, Upload, Check, AlertCircle } from 'lucide-react';
import { AuthContextType } from '../../App';

interface BookingPageProps {
  authContext: AuthContextType;
}

export function BookingPage({ authContext }: BookingPageProps) {
  const { type, id } = useParams<{ type: string; id: string }>();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({
    checkIn: '',
    checkOut: '',
    guests: 2,
    document: null as File | null,
    paymentMethod: 'card'
  });
  const [loading, setLoading] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const { language } = authContext;

  if (!authContext.user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <AlertCircle className="w-12 h-12 text-yellow-600 mx-auto mb-4" />
          <h2 className="text-2xl mb-4">
            {language === 'en' ? 'Login Required' : 'لاگ ان کی ضرورت ہے'}
          </h2>
          <p className="text-gray-600 mb-6">
            {language === 'en' 
              ? 'Please login to make a booking'
              : 'بکنگ کرنے کے لیے براہ کرم لاگ ان کریں'}
          </p>
          <button
            onClick={() => navigate('/login')}
            className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
          >
            {language === 'en' ? 'Go to Login' : 'لاگ ان پر جائیں'}
          </button>
        </div>
      </div>
    );
  }

  const t = {
    booking: language === 'en' ? 'Complete Your Booking' : 'اپنی بکنگ مکمل کریں',
    step1: language === 'en' ? 'Booking Details' : 'بکنگ کی تفصیلات',
    step2: language === 'en' ? 'Documents' : 'دستاویزات',
    step3: language === 'en' ? 'Payment' : 'ادائیگی',
    checkIn: language === 'en' ? 'Check-in Date' : 'چیک ان کی تاریخ',
    checkOut: language === 'en' ? 'Check-out Date' : 'چیک آؤٹ کی تاریخ',
    guests: language === 'en' ? 'Number of Guests' : 'مہمانوں کی تعداد',
    next: language === 'en' ? 'Next' : 'اگلا',
    back: language === 'en' ? 'Back' : 'واپس',
    uploadDoc: language === 'en' ? 'Upload CNIC/Passport' : 'شناختی کارڈ/پاسپورٹ اپ لوڈ کریں',
    optional: language === 'en' ? 'Optional' : 'اختیاری',
    paymentMethod: language === 'en' ? 'Payment Method' : 'ادائیگی کا طریقہ',
    card: language === 'en' ? 'Credit/Debit Card' : 'کریڈٹ/ڈیبٹ کارڈ',
    confirm: language === 'en' ? 'Confirm Booking' : 'بکنگ کی تصدیق کریں',
    total: language === 'en' ? 'Total Amount' : 'کل رقم',
    success: language === 'en' ? 'Booking Confirmed!' : 'بکنگ کی تصدیق ہو گئی!',
    successMsg: language === 'en' 
      ? 'Your booking has been confirmed. Check your email for details.'
      : 'آپ کی بکنگ کی تصدیق ہو گئی ہے۔ تفصیلات کے لیے اپنی ای میل چیک کریں۔',
    goToDashboard: language === 'en' ? 'Go to Dashboard' : 'ڈیش بورڈ پر جائیں'
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setBookingData({ ...bookingData, document: e.target.files[0] });
    }
  };

  const handleConfirmBooking = async () => {
    setLoading(true);
    
    // TODO: Replace with your backend API call
    // Simulate API call
    setTimeout(() => {
      setBookingConfirmed(true);
      setLoading(false);
      
      // Send confirmation email notification (mock)
      console.log('Booking confirmed for user:', authContext.user?.email);
    }, 2000);
  };

  if (bookingConfirmed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-emerald-600" />
          </div>
          <h2 className="text-2xl mb-4">{t.success}</h2>
          <p className="text-gray-600 mb-6">{t.successMsg}</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
          >
            {t.goToDashboard}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">{t.booking}</h1>
          
          {/* Progress Steps */}
          <div className="flex items-center gap-4 mt-6">
            {[1, 2, 3].map(s => (
              <div key={s} className="flex items-center gap-2">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm ${
                  step >= s 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  {s}
                </div>
                {s < 3 && <div className={`w-12 h-1 ${step > s ? 'bg-emerald-600' : 'bg-gray-200'}`} />}
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          {/* Step 1: Booking Details */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl mb-4">{t.step1}</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm mb-2">{t.checkIn}</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      value={bookingData.checkIn}
                      onChange={(e) => setBookingData({ ...bookingData, checkIn: e.target.value })}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2">{t.checkOut}</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="date"
                      value={bookingData.checkOut}
                      onChange={(e) => setBookingData({ ...bookingData, checkOut: e.target.value })}
                      required
                      min={bookingData.checkIn || new Date().toISOString().split('T')[0]}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm mb-2">{t.guests}</label>
                <input
                  type="number"
                  value={bookingData.guests}
                  onChange={(e) => setBookingData({ ...bookingData, guests: parseInt(e.target.value) })}
                  min="1"
                  max="10"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!bookingData.checkIn || !bookingData.checkOut}
                className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t.next}
              </button>
            </div>
          )}

          {/* Step 2: Documents */}
          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl mb-4">{t.step2}</h2>
              
              <div>
                <label className="block text-sm mb-2">
                  {t.uploadDoc} <span className="text-gray-500">({t.optional})</span>
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <input
                    type="file"
                    accept="image/*,.pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="document-upload"
                  />
                  <label
                    htmlFor="document-upload"
                    className="cursor-pointer text-emerald-600 hover:text-emerald-700"
                  >
                    {bookingData.document 
                      ? bookingData.document.name 
                      : language === 'en' 
                        ? 'Click to upload' 
                        : 'اپ لوڈ کرنے کے لیے کلک کریں'}
                  </label>
                  <p className="text-sm text-gray-500 mt-2">
                    {language === 'en' 
                      ? 'Supported formats: JPG, PNG, PDF' 
                      : 'تعاون یافتہ فارمیٹس: JPG، PNG، PDF'}
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  {t.back}
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                >
                  {t.next}
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Payment */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl mb-4">{t.step3}</h2>
              
              <div>
                <label className="block text-sm mb-2">{t.paymentMethod}</label>
                <select
                  value={bookingData.paymentMethod}
                  onChange={(e) => setBookingData({ ...bookingData, paymentMethod: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                >
                  <option value="card">{t.card}</option>
                </select>
              </div>

              <div className="bg-emerald-50 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-lg">{t.total}</span>
                  <span className="text-2xl text-emerald-600">PKR 25,500</span>
                </div>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg text-sm text-blue-800">
                <CreditCard className="w-5 h-5 inline mr-2" />
                {language === 'en' 
                  ? 'Your payment will be processed securely through Stripe. No payment details are stored on our servers.'
                  : 'آپ کی ادائیگی محفوظ طریقے سے Stripe کے ذریعے کی جائے گی۔ کوئی بھی ادائیگی کی تفصیلات ہمارے سرورز پر محفوظ نہیں کی جاتی ہیں۔'}
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(2)}
                  className="flex-1 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  {t.back}
                </button>
                <button
                  onClick={handleConfirmBooking}
                  disabled={loading}
                  className="flex-1 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Processing...' : t.confirm}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

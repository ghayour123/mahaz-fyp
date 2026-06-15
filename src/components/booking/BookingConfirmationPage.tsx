import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { CheckCircle, Download, Share2, MapPin, Calendar, Users, CreditCard, Phone, Mail, Printer, ArrowLeft, Home, AlertCircle } from 'lucide-react';
import { AuthContextType } from '../../App';

interface BookingConfirmationPageProps {
  authContext: AuthContextType;
}

export function BookingConfirmationPage({ authContext }: BookingConfirmationPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { language } = authContext;

  useEffect(() => {
    fetchBookingDetails();
  }, [id]);

  const fetchBookingDetails = async () => {
    try {
      // TODO: Connect to your backend API
      // const response = await fetch(`/api/bookings/${id}`);
      // const data = await response.json();
      // setBooking(data);
      
      // Mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      setBooking({
        id: id,
        confirmationNumber: `NPK${Date.now().toString().slice(-8)}`,
        type: 'hotel',
        name: 'Mountain View Hotel Naran',
        destination: 'Naran Valley',
        address: 'Main Naran Road, Naran, Khyber Pakhtunkhwa',
        checkIn: '2025-12-15',
        checkOut: '2025-12-18',
        guests: 2,
        rooms: 1,
        roomType: 'Deluxe Suite',
        amount: 25500,
        paymentMethod: 'Credit Card',
        paymentStatus: 'Paid',
        bookingDate: new Date().toISOString(),
        guestName: authContext.user?.name || 'Guest',
        guestEmail: authContext.user?.email || 'guest@example.com',
        guestPhone: '+92 300 1234567',
        partnerPhone: '+92 300 7654321',
        partnerEmail: 'mountainview@hotel.com',
        specialRequests: 'Mountain view room preferred',
        cancellationPolicy: 'Free cancellation up to 48 hours before check-in'
      });
    } catch (error) {
      console.error('Error fetching booking:', error);
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // TODO: Generate PDF receipt
    alert(language === 'en' ? 'PDF download will be available soon' : 'PDF ڈاؤن لوڈ جلد دستیاب ہوگا');
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Booking Confirmation',
          text: `Booking Confirmation: ${booking?.confirmationNumber}`,
          url: window.location.href
        });
      } catch (error) {
        console.error('Error sharing:', error);
      }
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert(language === 'en' ? 'Link copied to clipboard!' : 'لنک کلپ بورڈ پر کاپی ہو گیا!');
    }
  };

  const t = {
    title: language === 'en' ? 'Booking Confirmed!' : 'بکنگ کی تصدیق!',
    subtitle: language === 'en' ? 'Your booking has been successfully confirmed' : 'آپ کی بکنگ کامیابی سے تصدیق شدہ ہے',
    confirmationNumber: language === 'en' ? 'Confirmation Number' : 'تصدیقی نمبر',
    emailSent: language === 'en' ? 'A confirmation email has been sent to' : 'ایک تصدیقی ای میل بھیجی گئی ہے',
    bookingDetails: language === 'en' ? 'Booking Details' : 'بکنگ کی تفصیلات',
    propertyInfo: language === 'en' ? 'Property Information' : 'جائیداد کی معلومات',
    guestInfo: language === 'en' ? 'Guest Information' : 'مہمان کی معلومات',
    paymentInfo: language === 'en' ? 'Payment Information' : 'ادائیگی کی معلومات',
    checkIn: language === 'en' ? 'Check-in' : 'چیک ان',
    checkOut: language === 'en' ? 'Check-out' : 'چیک آؤٹ',
    guests: language === 'en' ? 'Guests' : 'مہمان',
    rooms: language === 'en' ? 'Rooms' : 'کمرے',
    roomType: language === 'en' ? 'Room Type' : 'کمرے کی قسم',
    totalAmount: language === 'en' ? 'Total Amount' : 'کل رقم',
    paymentMethod: language === 'en' ? 'Payment Method' : 'ادائیگی کا طریقہ',
    paymentStatus: language === 'en' ? 'Payment Status' : 'ادائیگی کی حالت',
    name: language === 'en' ? 'Name' : 'نام',
    email: language === 'en' ? 'Email' : 'ای میل',
    phone: language === 'en' ? 'Phone' : 'فون',
    address: language === 'en' ? 'Address' : 'پتہ',
    contactProperty: language === 'en' ? 'Contact Property' : 'جائیداد سے رابطہ کریں',
    specialRequests: language === 'en' ? 'Special Requests' : 'خصوصی درخواستیں',
    cancellationPolicy: language === 'en' ? 'Cancellation Policy' : 'منسوخی کی پالیسی',
    print: language === 'en' ? 'Print' : 'پرنٹ کریں',
    download: language === 'en' ? 'Download PDF' : 'PDF ڈاؤن لوڈ کریں',
    share: language === 'en' ? 'Share' : 'شیئر کریں',
    backToDashboard: language === 'en' ? 'Back to Dashboard' : 'ڈیش بورڈ پر واپس',
    backToHome: language === 'en' ? 'Back to Home' : 'ہوم پر واپس',
    importantInfo: language === 'en' ? 'Important Information' : 'اہم معلومات',
    qrCode: language === 'en' ? 'QR Code for Check-in' : 'چیک ان کے لیے QR کوڈ',
    paid: language === 'en' ? 'Paid' : 'ادا شدہ'
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Booking not found</h2>
          <Link to="/" className="text-emerald-600 hover:underline">
            {t.backToHome}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-6 text-center print:shadow-none">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-emerald-600" />
          </div>
          
          <h1 className="text-3xl mb-3 text-emerald-600">{t.title}</h1>
          <p className="text-gray-600 mb-6">{t.subtitle}</p>
          
          <div className="bg-emerald-50 border-2 border-emerald-200 rounded-xl p-6 mb-6">
            <p className="text-gray-600 text-sm mb-2">{t.confirmationNumber}</p>
            <p className="text-3xl tracking-wider text-emerald-700">{booking.confirmationNumber}</p>
          </div>
          
          <p className="text-gray-600 text-sm">
            {t.emailSent} <span className="font-medium text-gray-900">{booking.guestEmail}</span>
          </p>
          
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 justify-center mt-8 print:hidden">
            <button
              onClick={handlePrint}
              className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              {t.print}
            </button>
            <button
              onClick={handleDownload}
              className="px-6 py-3 border-2 border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              {t.download}
            </button>
            <button
              onClick={handleShare}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <Share2 className="w-4 h-4" />
              {t.share}
            </button>
          </div>
        </div>

        {/* Booking Details */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden print:shadow-none">
          {/* Property Info */}
          <div className="p-8 border-b border-gray-200">
            <h2 className="text-xl mb-6">{t.propertyInfo}</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-2xl text-emerald-600 mb-2">{booking.name}</h3>
                <div className="flex items-start gap-2 text-gray-600">
                  <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div>
                    <p>{booking.destination}</p>
                    <p className="text-sm">{booking.address}</p>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">{t.phone}</p>
                    <p className="text-gray-900">{booking.partnerPhone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-500">{t.email}</p>
                    <p className="text-gray-900">{booking.partnerEmail}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Booking Details */}
          <div className="p-8 border-b border-gray-200">
            <h2 className="text-xl mb-6">{t.bookingDetails}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">{t.checkIn}</p>
                  <p className="text-gray-900">{new Date(booking.checkIn).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">{t.checkOut}</p>
                  <p className="text-gray-900">{new Date(booking.checkOut).toLocaleDateString('en-US', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' })}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Users className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">{t.guests}</p>
                  <p className="text-gray-900">{booking.guests} {language === 'en' ? 'Guests' : 'مہمان'}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Home className="w-5 h-5 text-emerald-600 mt-0.5" />
                <div>
                  <p className="text-sm text-gray-500">{t.roomType}</p>
                  <p className="text-gray-900">{booking.roomType} ({booking.rooms} {t.rooms})</p>
                </div>
              </div>
            </div>
            
            {booking.specialRequests && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500 mb-2">{t.specialRequests}</p>
                <p className="text-gray-700">{booking.specialRequests}</p>
              </div>
            )}
          </div>

          {/* Guest Info */}
          <div className="p-8 border-b border-gray-200">
            <h2 className="text-xl mb-6">{t.guestInfo}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">{t.name}</p>
                <p className="text-gray-900">{booking.guestName}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">{t.email}</p>
                <p className="text-gray-900">{booking.guestEmail}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">{t.phone}</p>
                <p className="text-gray-900">{booking.guestPhone}</p>
              </div>
            </div>
          </div>

          {/* Payment Info */}
          <div className="p-8 bg-gray-50">
            <h2 className="text-xl mb-6">{t.paymentInfo}</h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-gray-600">{t.paymentMethod}</span>
                <span className="text-gray-900 flex items-center gap-2">
                  <CreditCard className="w-4 h-4" />
                  {booking.paymentMethod}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">{t.paymentStatus}</span>
                <span className="px-4 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm">
                  {t.paid}
                </span>
              </div>
              <div className="flex justify-between items-center pt-4 border-t-2 border-gray-200">
                <span className="text-xl">{t.totalAmount}</span>
                <span className="text-2xl text-emerald-600">
                  PKR {booking.amount.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Important Info */}
          <div className="p-8 bg-yellow-50 border-t-4 border-yellow-400">
            <h3 className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-yellow-600" />
              {t.importantInfo}
            </h3>
            <p className="text-sm text-gray-700 mb-2">{t.cancellationPolicy}:</p>
            <p className="text-sm text-gray-600">{booking.cancellationPolicy}</p>
          </div>

          {/* QR Code Placeholder */}
          <div className="p-8 text-center border-t border-gray-200">
            <p className="text-sm text-gray-500 mb-4">{t.qrCode}</p>
            <div className="w-40 h-40 mx-auto bg-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
              <p className="text-xs text-gray-400">QR Code<br/>Coming Soon</p>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row gap-4 print:hidden">
          <Link
            to="/dashboard"
            className="flex-1 px-6 py-4 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-5 h-5" />
            {t.backToDashboard}
          </Link>
          <Link
            to="/"
            className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
          >
            <Home className="w-5 h-5" />
            {t.backToHome}
          </Link>
        </div>
      </div>
    </div>
  );
}
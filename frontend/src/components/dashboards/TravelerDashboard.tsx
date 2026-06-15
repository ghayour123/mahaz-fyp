import { useState } from 'react';
import { Calendar, MapPin, Star, FileText, Bookmark, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AuthContextType } from '../../App';
import { ReviewModal, ReviewData } from '../ui/ReviewModal';

interface TravelerDashboardProps {
  authContext: AuthContextType;
}

export function TravelerDashboard({ authContext }: TravelerDashboardProps) {
  const [activeTab, setActiveTab] = useState<'bookings' | 'saved' | 'reviews'>('bookings');
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const { language } = authContext;

  const handleWriteReview = (booking: any) => {
    setSelectedBooking(booking);
    setShowReviewModal(true);
  };

  const handleSubmitReview = (reviewData: ReviewData) => {
    // TODO: Send to backend API
    console.log('Review submitted:', reviewData, 'for booking:', selectedBooking);
    alert(language === 'en' ? 'Review submitted successfully!' : 'جائزہ کامیابی سے جمع ہو گیا!');
  };

  // Mock data - Replace with your backend API
  const mockBookings = [
    {
      id: '1',
      type: 'hotel',
      name: 'Mountain View Hotel Naran',
      destination: 'Naran',
      checkIn: '2025-12-15',
      checkOut: '2025-12-18',
      status: 'confirmed',
      amount: 25500
    },
    {
      id: '2',
      type: 'transport',
      name: '4x4 Land Cruiser',
      destination: 'Hunza',
      date: '2025-12-20',
      status: 'pending',
      amount: 15000
    }
  ];

  const mockSaved = [
    { id: '1', name: 'Hunza Valley Tour', type: 'package', price: 45000 },
    { id: '2', name: 'Skardu Adventure', type: 'package', price: 55000 }
  ];

  const mockReviews = [
    {
      id: '1',
      bookingName: 'Mountain View Hotel Naran',
      rating: 5,
      comment: 'Excellent service and beautiful views!',
      date: '2025-11-20'
    }
  ];

  const t = {
    welcome: language === 'en' ? 'Welcome back' : 'خوش آمدید',
    myBookings: language === 'en' ? 'My Bookings' : 'میری بکنگز',
    savedItems: language === 'en' ? 'Saved Items' : 'محفوظ شدہ اشیاء',
    myReviews: language === 'en' ? 'My Reviews' : 'میرے جائزے',
    activeBookings: language === 'en' ? 'Active Bookings' : 'فعال بکنگز',
    pastBookings: language === 'en' ? 'Past Bookings' : 'ماضی کی بکنگز',
    upcomingTrips: language === 'en' ? 'Upcoming Trips' : 'آنے والے سفر',
    checkIn: language === 'en' ? 'Check-in' : 'چیک ان',
    checkOut: language === 'en' ? 'Check-out' : 'چیک آؤٹ',
    date: language === 'en' ? 'Date' : 'تاریخ',
    status: language === 'en' ? 'Status' : 'حالت',
    confirmed: language === 'en' ? 'Confirmed' : 'تصدیق شدہ',
    pending: language === 'en' ? 'Pending' : 'زیر التواء',
    amount: language === 'en' ? 'Amount' : 'رقم',
    viewDetails: language === 'en' ? 'View Details' : 'تفصیلات دیکھیں',
    writeReview: language === 'en' ? 'Write Review' : 'جائزہ لکھیں',
    noBookings: language === 'en' ? 'No bookings yet' : 'ابھی تک کوئی بکنگ نہیں',
    startExploring: language === 'en' ? 'Start exploring destinations' : 'منزلوں کی تلاش شروع کریں',
    noSaved: language === 'en' ? 'No saved items' : 'کوئی محفوظ شدہ اشیاء نہیں',
    noReviews: language === 'en' ? 'No reviews yet' : 'ابھی تک کوئی جائزہ نہیں'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">
            {t.welcome}, {authContext.user?.name}!
          </h1>
          <p className="text-gray-600">
            {language === 'en' 
              ? 'Manage your bookings and explore new destinations'
              : 'اپنی بکنگز کا نظم کریں اور نئی منزلیں دریافت کریں'}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{t.activeBookings}</p>
                <p className="text-3xl">2</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{t.upcomingTrips}</p>
                <p className="text-3xl">1</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <MapPin className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{t.savedItems}</p>
                <p className="text-3xl">{mockSaved.length}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Bookmark className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('bookings')}
                className={`px-6 py-4 ${
                  activeTab === 'bookings'
                    ? 'border-b-2 border-emerald-600 text-emerald-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.myBookings}
              </button>
              <button
                onClick={() => setActiveTab('saved')}
                className={`px-6 py-4 ${
                  activeTab === 'saved'
                    ? 'border-b-2 border-emerald-600 text-emerald-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.savedItems}
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`px-6 py-4 ${
                  activeTab === 'reviews'
                    ? 'border-b-2 border-emerald-600 text-emerald-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.myReviews}
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Bookings Tab */}
            {activeTab === 'bookings' && (
              <div className="space-y-4">
                {mockBookings.length > 0 ? (
                  mockBookings.map(booking => (
                    <div key={booking.id} className="border border-gray-200 rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg mb-1">{booking.name}</h3>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span>{booking.destination}</span>
                          </div>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          booking.status === 'confirmed'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {booking.status === 'confirmed' ? t.confirmed : t.pending}
                        </span>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4 mb-4 text-sm">
                        <div>
                          <span className="text-gray-600">{t.checkIn}:</span>
                          <p>{booking.checkIn || booking.date}</p>
                        </div>
                        {booking.checkOut && (
                          <div>
                            <span className="text-gray-600">{t.checkOut}:</span>
                            <p>{booking.checkOut}</p>
                          </div>
                        )}
                        <div>
                          <span className="text-gray-600">{t.amount}:</span>
                          <p>PKR {booking.amount.toLocaleString()}</p>
                        </div>
                      </div>

                      <div className="flex gap-3">
                        <button className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-sm">
                          {t.viewDetails}
                        </button>
                        <button 
                          onClick={() => handleWriteReview(booking)}
                          className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm"
                        >
                          {t.writeReview}
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <AlertCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl mb-2">{t.noBookings}</h3>
                    <Link to="/search" className="text-emerald-600 hover:text-emerald-700">
                      {t.startExploring}
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* Saved Tab */}
            {activeTab === 'saved' && (
              <div className="space-y-4">
                {mockSaved.length > 0 ? (
                  mockSaved.map(item => (
                    <div key={item.id} className="border border-gray-200 rounded-lg p-6 flex items-center justify-between">
                      <div>
                        <h3 className="text-lg mb-1">{item.name}</h3>
                        <p className="text-gray-600">PKR {item.price.toLocaleString()}</p>
                      </div>
                      <Link
                        to={`/search`}
                        className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                      >
                        {language === 'en' ? 'View' : 'دیکھیں'}
                      </Link>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <Bookmark className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl">{t.noSaved}</h3>
                  </div>
                )}
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div className="space-y-4">
                {mockReviews.length > 0 ? (
                  mockReviews.map(review => (
                    <div key={review.id} className="border border-gray-200 rounded-lg p-6">
                      <h3 className="mb-2">{review.bookingName}</h3>
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'fill-yellow-400 text-yellow-400'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-gray-700 mb-2">{review.comment}</p>
                      <p className="text-sm text-gray-500">{review.date}</p>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-12">
                    <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-xl">{t.noReviews}</h3>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Review Modal */}
        {selectedBooking && (
          <ReviewModal
            isOpen={showReviewModal}
            onClose={() => setShowReviewModal(false)}
            onSubmit={handleSubmitReview}
            itemName={selectedBooking.name}
            language={language}
          />
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Hotel, DollarSign, Calendar, Plus, Edit, Image as ImageIcon } from 'lucide-react';
import { AuthContextType } from '../../App';
import { AddRoomModal, RoomData } from './AddRoomModal';

interface HotelPartnerDashboardProps {
  authContext: AuthContextType;
}

export function HotelPartnerDashboard({ authContext }: HotelPartnerDashboardProps) {
  const [showAddRoom, setShowAddRoom] = useState(false);
  const { language } = authContext;

  const handleSaveRoom = (roomData: RoomData) => {
    // TODO: Send to backend API
    console.log('New room data:', roomData);
    // Show success message
    alert(language === 'en' ? 'Room added successfully!' : 'کمرہ کامیابی سے شامل ہو گیا!');
  };

  const mockRooms = [
    { id: '1', name: 'Deluxe Room', price: 8500, available: true, bookings: 12 },
    { id: '2', name: 'Suite', price: 12000, available: true, bookings: 8 }
  ];

  const mockBookings = [
    { id: '1', guest: 'Ahmad Khan', room: 'Deluxe Room', checkIn: '2025-12-15', amount: 25500 },
    { id: '2', guest: 'Sara Ahmed', room: 'Suite', checkIn: '2025-12-20', amount: 36000 }
  ];

  const t = {
    title: language === 'en' ? 'Hotel Partner Dashboard' : 'ہوٹل پارٹنر ڈیش بورڈ',
    rooms: language === 'en' ? 'My Rooms' : 'میرے کمرے',
    bookings: language === 'en' ? 'Bookings' : 'بکنگز',
    revenue: language === 'en' ? 'Revenue' : 'آمدنی',
    addRoom: language === 'en' ? 'Add Room' : 'کمرہ شامل کریں',
    available: language === 'en' ? 'Available' : 'دستیاب',
    notAvailable: language === 'en' ? 'Not Available' : 'دستیاب نہیں',
    edit: language === 'en' ? 'Edit' : 'ترمیم',
    updateAvailability: language === 'en' ? 'Update Availability' : 'دستیابی اپ ڈیٹ کریں'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl mb-8">{t.title}</h1>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{t.rooms}</p>
                <p className="text-3xl">{mockRooms.length}</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Hotel className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{t.bookings}</p>
                <p className="text-3xl">{mockBookings.length}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{t.revenue}</p>
                <p className="text-3xl">PKR 61K</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Rooms Management */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl">{t.rooms}</h2>
            <button
              onClick={() => setShowAddRoom(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
            >
              <Plus className="w-5 h-5" />
              {t.addRoom}
            </button>
          </div>

          <div className="space-y-4">
            {mockRooms.map(room => (
              <div key={room.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg mb-2">{room.name}</h3>
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Price:</span>
                        <p>PKR {room.price.toLocaleString()} / night</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Status:</span>
                        <p className={room.available ? 'text-emerald-600' : 'text-red-600'}>
                          {room.available ? t.available : t.notAvailable}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-600">Total Bookings:</span>
                        <p>{room.bookings}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <Edit className="w-5 h-5 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg">
                      <ImageIcon className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Bookings */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h2 className="text-2xl mb-6">Recent {t.bookings}</h2>
          <div className="space-y-4">
            {mockBookings.map(booking => (
              <div key={booking.id} className="border border-gray-200 rounded-lg p-6 flex items-center justify-between">
                <div>
                  <h3 className="mb-2">{booking.guest}</h3>
                  <p className="text-sm text-gray-600">{booking.room} · Check-in: {booking.checkIn}</p>
                </div>
                <div className="text-right">
                  <p className="text-emerald-600">PKR {booking.amount.toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Room Modal */}
        <AddRoomModal
          isOpen={showAddRoom}
          onClose={() => setShowAddRoom(false)}
          language={language}
          onSave={handleSaveRoom}
        />
      </div>
    </div>
  );
}

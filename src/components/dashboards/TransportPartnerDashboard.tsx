import { useState } from 'react';
import { Car, DollarSign, Calendar, Plus, Edit } from 'lucide-react';
import { AuthContextType } from '../../App';
import { AddVehicleModal, VehicleData } from './AddVehicleModal';

interface TransportPartnerDashboardProps {
  authContext: AuthContextType;
}

export function TransportPartnerDashboard({ authContext }: TransportPartnerDashboardProps) {
  const [showAddVehicle, setShowAddVehicle] = useState(false);
  const { language } = authContext;

  const handleSaveVehicle = (vehicleData: VehicleData) => {
    // TODO: Send to backend API
    console.log('New vehicle data:', vehicleData);
    // Show success message
    alert(language === 'en' ? 'Vehicle added successfully!' : 'گاڑی کامیابی سے شامل ہو گئی!');
  };

  const mockVehicles = [
    { id: '1', name: 'Toyota Land Cruiser', type: '4x4', price: 15000, available: true, trips: 25 },
    { id: '2', name: 'Jeep Wrangler', type: 'Off-road', price: 12000, available: true, trips: 18 }
  ];

  const mockBookings = [
    { id: '1', customer: 'Ali Raza', vehicle: 'Land Cruiser', date: '2025-12-15', route: 'Naran - Saif-ul-Malook', amount: 15000 },
    { id: '2', customer: 'Fatima Shah', vehicle: 'Jeep Wrangler', date: '2025-12-20', route: 'Hunza Valley Tour', amount: 12000 }
  ];

  const t = {
    title: language === 'en' ? 'Transport Partner Dashboard' : 'ٹرانسپورٹ پارٹنر ڈیش بورڈ',
    vehicles: language === 'en' ? 'My Vehicles' : 'میری گاڑیاں',
    bookings: language === 'en' ? 'Bookings' : 'بکنگز',
    revenue: language === 'en' ? 'Revenue' : 'آمدنی',
    addVehicle: language === 'en' ? 'Add Vehicle' : 'گاڑی شامل کریں',
    available: language === 'en' ? 'Available' : 'دستیاب',
    notAvailable: language === 'en' ? 'Not Available' : 'دستیاب نہیں'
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
                <p className="text-gray-600 text-sm mb-1">{t.vehicles}</p>
                <p className="text-3xl">{mockVehicles.length}</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Car className="w-6 h-6 text-emerald-600" />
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
                <p className="text-3xl">PKR 27K</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Vehicles Management */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl">{t.vehicles}</h2>
            <button
              onClick={() => setShowAddVehicle(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
            >
              <Plus className="w-5 h-5" />
              {t.addVehicle}
            </button>
          </div>

          <div className="space-y-4">
            {mockVehicles.map(vehicle => (
              <div key={vehicle.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg mb-2">{vehicle.name}</h3>
                    <div className="grid md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Type:</span>
                        <p>{vehicle.type}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Price:</span>
                        <p>PKR {vehicle.price.toLocaleString()} / day</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Status:</span>
                        <p className={vehicle.available ? 'text-emerald-600' : 'text-red-600'}>
                          {vehicle.available ? t.available : t.notAvailable}
                        </p>
                      </div>
                      <div>
                        <span className="text-gray-600">Total Trips:</span>
                        <p>{vehicle.trips}</p>
                      </div>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-gray-100 rounded-lg">
                    <Edit className="w-5 h-5 text-gray-600" />
                  </button>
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
              <div key={booking.id} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="mb-2">{booking.customer}</h3>
                    <p className="text-sm text-gray-600">{booking.vehicle} · {booking.date}</p>
                    <p className="text-sm text-gray-600">Route: {booking.route}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-emerald-600">PKR {booking.amount.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add Vehicle Modal */}
        <AddVehicleModal
          isOpen={showAddVehicle}
          onClose={() => setShowAddVehicle(false)}
          language={language}
          onSave={handleSaveVehicle}
        />
      </div>
    </div>
  );
}

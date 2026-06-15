import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Upload } from 'lucide-react';

interface AddVehicleModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'en' | 'ur';
  onSave: (vehicleData: VehicleData) => void;
}

export interface VehicleData {
  name: string;
  type: string;
  price: number;
  capacity: number;
  features: string[];
  description: string;
  plateNumber: string;
  images: File[];
}

export function AddVehicleModal({ isOpen, onClose, language, onSave }: AddVehicleModalProps) {
  const [vehicleData, setVehicleData] = useState<VehicleData>({
    name: '',
    type: 'car',
    price: 0,
    capacity: 4,
    features: [],
    description: '',
    plateNumber: '',
    images: []
  });

  const t = {
    title: language === 'en' ? 'Add New Vehicle' : 'نئی گاڑی شامل کریں',
    vehicleName: language === 'en' ? 'Vehicle Name' : 'گاڑی کا نام',
    vehicleType: language === 'en' ? 'Vehicle Type' : 'گاڑی کی قسم',
    price: language === 'en' ? 'Price per Day (PKR)' : 'قیمت فی دن (PKR)',
    capacity: language === 'en' ? 'Passenger Capacity' : 'مسافر کی گنجائش',
    plateNumber: language === 'en' ? 'Plate Number' : 'نمبر پلیٹ',
    features: language === 'en' ? 'Features' : 'خصوصیات',
    description: language === 'en' ? 'Description' : 'تفصیل',
    uploadImages: language === 'en' ? 'Upload Images' : 'تصاویر اپ لوڈ کریں',
    cancel: language === 'en' ? 'Cancel' : 'منسوخ کریں',
    save: language === 'en' ? 'Save Vehicle' : 'گاڑی محفوظ کریں',
    car: language === 'en' ? 'Car' : 'کار',
    van: language === 'en' ? 'Van' : 'وین',
    suv: language === 'en' ? 'SUV' : 'ایس یو وی',
    bus: language === 'en' ? 'Bus' : 'بس',
    coaster: language === 'en' ? 'Coaster' : 'کوسٹر',
    ac: language === 'en' ? 'Air Conditioning' : 'ائیر کنڈیشننگ',
    wifi: language === 'en' ? 'WiFi' : 'وائی فائی',
    gps: language === 'en' ? 'GPS Navigation' : 'جی پی ایس نیویگیشن',
    music: language === 'en' ? 'Music System' : 'میوزک سسٹم',
    luggage: language === 'en' ? 'Luggage Space' : 'سامان کی جگہ'
  };

  const vehicleTypes = [
    { value: 'car', label: t.car },
    { value: 'van', label: t.van },
    { value: 'suv', label: t.suv },
    { value: 'coaster', label: t.coaster },
    { value: 'bus', label: t.bus }
  ];

  const featureOptions = [
    { value: 'ac', label: t.ac },
    { value: 'wifi', label: t.wifi },
    { value: 'gps', label: t.gps },
    { value: 'music', label: t.music },
    { value: 'luggage', label: t.luggage }
  ];

  const handleFeatureToggle = (feature: string) => {
    if (vehicleData.features.includes(feature)) {
      setVehicleData({
        ...vehicleData,
        features: vehicleData.features.filter(f => f !== feature)
      });
    } else {
      setVehicleData({
        ...vehicleData,
        features: [...vehicleData.features, feature]
      });
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setVehicleData({
        ...vehicleData,
        images: Array.from(e.target.files)
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(vehicleData);
    // Reset form
    setVehicleData({
      name: '',
      type: 'car',
      price: 0,
      capacity: 4,
      features: [],
      description: '',
      plateNumber: '',
      images: []
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t.title} maxWidth="xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Vehicle Name */}
        <div>
          <label className="block text-sm mb-2">{t.vehicleName}</label>
          <input
            type="text"
            value={vehicleData.name}
            onChange={(e) => setVehicleData({ ...vehicleData, name: e.target.value })}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            placeholder={language === 'en' ? 'e.g., Toyota Corolla 2023' : 'مثال: ٹویوٹا کرولا 2023'}
          />
        </div>

        {/* Vehicle Type */}
        <div>
          <label className="block text-sm mb-2">{t.vehicleType}</label>
          <select
            value={vehicleData.type}
            onChange={(e) => setVehicleData({ ...vehicleData, type: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            {vehicleTypes.map(type => (
              <option key={type.value} value={type.value}>{type.label}</option>
            ))}
          </select>
        </div>

        {/* Price, Capacity, and Plate Number */}
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm mb-2">{t.price}</label>
            <input
              type="number"
              value={vehicleData.price}
              onChange={(e) => setVehicleData({ ...vehicleData, price: parseInt(e.target.value) })}
              required
              min="0"
              step="100"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div>
            <label className="block text-sm mb-2">{t.capacity}</label>
            <input
              type="number"
              value={vehicleData.capacity}
              onChange={(e) => setVehicleData({ ...vehicleData, capacity: parseInt(e.target.value) })}
              required
              min="1"
              max="50"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
          <div>
            <label className="block text-sm mb-2">{t.plateNumber}</label>
            <input
              type="text"
              value={vehicleData.plateNumber}
              onChange={(e) => setVehicleData({ ...vehicleData, plateNumber: e.target.value })}
              required
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
              placeholder={language === 'en' ? 'ABC-1234' : 'ABC-1234'}
            />
          </div>
        </div>

        {/* Features */}
        <div>
          <label className="block text-sm mb-3">{t.features}</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {featureOptions.map(option => (
              <label
                key={option.value}
                className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
              >
                <input
                  type="checkbox"
                  checked={vehicleData.features.includes(option.value)}
                  onChange={() => handleFeatureToggle(option.value)}
                  className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-600"
                />
                <span className="text-sm">{option.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm mb-2">{t.description}</label>
          <textarea
            value={vehicleData.description}
            onChange={(e) => setVehicleData({ ...vehicleData, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            placeholder={language === 'en' ? 'Describe your vehicle...' : 'اپنی گاڑی کی تفصیل...'}
          />
        </div>

        {/* Image Upload */}
        <div>
          <label className="block text-sm mb-2">{t.uploadImages}</label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
            <Upload className="w-10 h-10 text-gray-400 mx-auto mb-3" />
            <input
              type="file"
              accept="image/*"
              multiple
              onChange={handleImageUpload}
              className="hidden"
              id="vehicle-images"
            />
            <label
              htmlFor="vehicle-images"
              className="cursor-pointer text-emerald-600 hover:text-emerald-700"
            >
              {vehicleData.images.length > 0
                ? `${vehicleData.images.length} ${language === 'en' ? 'images selected' : 'تصاویر منتخب'}`
                : language === 'en'
                ? 'Click to upload vehicle images'
                : 'گاڑی کی تصاویر اپ لوڈ کرنے کے لیے کلک کریں'}
            </label>
            <p className="text-sm text-gray-500 mt-2">
              {language === 'en' ? 'JPG, PNG up to 5MB each' : 'JPG، PNG 5MB تک ہر ایک'}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            {t.cancel}
          </button>
          <button
            type="submit"
            className="flex-1 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            {t.save}
          </button>
        </div>
      </form>
    </Modal>
  );
}

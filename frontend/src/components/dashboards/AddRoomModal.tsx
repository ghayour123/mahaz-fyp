import { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Upload } from 'lucide-react';

interface AddRoomModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: 'en' | 'ur';
  onSave: (roomData: RoomData) => void;
}

export interface RoomData {
  name: string;
  type: string;
  price: number;
  capacity: number;
  facilities: string[];
  description: string;
  images: File[];
}

export function AddRoomModal({ isOpen, onClose, language, onSave }: AddRoomModalProps) {
  const [roomData, setRoomData] = useState<RoomData>({
    name: '',
    type: 'deluxe',
    price: 0,
    capacity: 2,
    facilities: [],
    description: '',
    images: []
  });

  const t = {
    title: language === 'en' ? 'Add New Room' : 'نیا کمرہ شامل کریں',
    roomName: language === 'en' ? 'Room Name' : 'کمرے کا نام',
    roomType: language === 'en' ? 'Room Type' : 'کمرے کی قسم',
    price: language === 'en' ? 'Price per Night (PKR)' : 'قیمت فی رات (PKR)',
    capacity: language === 'en' ? 'Maximum Guests' : 'زیادہ سے زیادہ مہمان',
    facilities: language === 'en' ? 'Facilities' : 'سہولیات',
    description: language === 'en' ? 'Description' : 'تفصیل',
    uploadImages: language === 'en' ? 'Upload Images' : 'تصاویر اپ لوڈ کریں',
    cancel: language === 'en' ? 'Cancel' : 'منسوخ کریں',
    save: language === 'en' ? 'Save Room' : 'کمرہ محفوظ کریں',
    deluxe: language === 'en' ? 'Deluxe' : 'ڈیلکس',
    suite: language === 'en' ? 'Suite' : 'سویٹ',
    standard: language === 'en' ? 'Standard' : 'معیاری',
    wifi: language === 'en' ? 'WiFi' : 'وائی فائی',
    ac: language === 'en' ? 'Air Conditioning' : 'ائیر کنڈیشننگ',
    tv: language === 'en' ? 'TV' : 'ٹی وی',
    minibar: language === 'en' ? 'Mini Bar' : 'منی بار',
    balcony: language === 'en' ? 'Balcony' : 'بالکونی'
  };

  const facilityOptions = [
    { value: 'wifi', label: t.wifi },
    { value: 'ac', label: t.ac },
    { value: 'tv', label: t.tv },
    { value: 'minibar', label: t.minibar },
    { value: 'balcony', label: t.balcony }
  ];

  const handleFacilityToggle = (facility: string) => {
    if (roomData.facilities.includes(facility)) {
      setRoomData({
        ...roomData,
        facilities: roomData.facilities.filter(f => f !== facility)
      });
    } else {
      setRoomData({
        ...roomData,
        facilities: [...roomData.facilities, facility]
      });
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setRoomData({
        ...roomData,
        images: Array.from(e.target.files)
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(roomData);
    // Reset form
    setRoomData({
      name: '',
      type: 'deluxe',
      price: 0,
      capacity: 2,
      facilities: [],
      description: '',
      images: []
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t.title} maxWidth="xl">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Room Name */}
        <div>
          <label className="block text-sm mb-2">{t.roomName}</label>
          <input
            type="text"
            value={roomData.name}
            onChange={(e) => setRoomData({ ...roomData, name: e.target.value })}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            placeholder={language === 'en' ? 'e.g., Deluxe Mountain View Room' : 'مثال: ڈیلکس ماؤنٹین ویو روم'}
          />
        </div>

        {/* Room Type */}
        <div>
          <label className="block text-sm mb-2">{t.roomType}</label>
          <select
            value={roomData.type}
            onChange={(e) => setRoomData({ ...roomData, type: e.target.value })}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
          >
            <option value="standard">{t.standard}</option>
            <option value="deluxe">{t.deluxe}</option>
            <option value="suite">{t.suite}</option>
          </select>
        </div>

        {/* Price and Capacity */}
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm mb-2">{t.price}</label>
            <input
              type="number"
              value={roomData.price}
              onChange={(e) => setRoomData({ ...roomData, price: parseInt(e.target.value) })}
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
              value={roomData.capacity}
              onChange={(e) => setRoomData({ ...roomData, capacity: parseInt(e.target.value) })}
              required
              min="1"
              max="10"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            />
          </div>
        </div>

        {/* Facilities */}
        <div>
          <label className="block text-sm mb-3">{t.facilities}</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {facilityOptions.map(option => (
              <label
                key={option.value}
                className="flex items-center gap-2 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50"
              >
                <input
                  type="checkbox"
                  checked={roomData.facilities.includes(option.value)}
                  onChange={() => handleFacilityToggle(option.value)}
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
            value={roomData.description}
            onChange={(e) => setRoomData({ ...roomData, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
            placeholder={language === 'en' ? 'Describe your room...' : 'اپنے کمرے کی تفصیل...'}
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
              id="room-images"
            />
            <label
              htmlFor="room-images"
              className="cursor-pointer text-emerald-600 hover:text-emerald-700"
            >
              {roomData.images.length > 0
                ? `${roomData.images.length} ${language === 'en' ? 'images selected' : 'تصاویر منتخب'}`
                : language === 'en'
                ? 'Click to upload room images'
                : 'کمرے کی تصاویر اپ لوڈ کرنے کے لیے کلک کریں'}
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

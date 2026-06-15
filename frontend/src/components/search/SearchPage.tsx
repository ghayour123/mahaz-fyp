import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, Star, MapPin, Users, Bed, Car as CarIcon } from 'lucide-react';
import { AuthContextType } from '../../App';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface SearchPageProps {
  authContext: AuthContextType;
}

interface SearchResult {
  id: string;
  type: 'hotel' | 'transport' | 'package';
  name: string;
  destination: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  available: boolean;
  features: string[];
}


export function SearchPage({ authContext }: SearchPageProps) {
  const [searchParams] = useSearchParams();
  const [results, setResults] = useState<SearchResult[]>([]);
  const [filters, setFilters] = useState({
    destination: searchParams.get('destination') || '',
    type: searchParams.get('type') || 'all',
    minPrice: 0,
    maxPrice: 50000,
    minRating: 0
  });
  const [showFilters, setShowFilters] = useState(false);
  const { language } = authContext;

  useEffect(() => {
    const fetchSearchResults = async () => {
      try {
        const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';
        const params = new URLSearchParams();
        
        if (filters.destination) params.append('destination', filters.destination);
        if (filters.type !== 'all') params.append('type', filters.type);
        if (filters.minPrice > 0) params.append('minPrice', filters.minPrice.toString());
        if (filters.maxPrice < 50000) params.append('maxPrice', filters.maxPrice.toString());
        if (filters.minRating > 0) params.append('minRating', filters.minRating.toString());

        const response = await fetch(`${API_URL}/search?${params.toString()}`);
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();

        if (data.success && data.results) {
          const formattedResults: SearchResult[] = [];
          
          if (data.results.hotels) {
            data.results.hotels.forEach((hotel: any) => {
              if (hotel.rooms && hotel.rooms.length > 0) {
                hotel.rooms.forEach((room: any) => {
                  formattedResults.push({
                    id: room._id || room.id || hotel._id,
                    type: 'hotel',
                    name: `${hotel.name}${room.name ? ' - ' + room.name : ''}`,
                    destination: hotel.destination,
                    price: room.price || hotel.pricePerNight || 0,
                    rating: hotel.rating || 0,
                    reviews: hotel.totalReviews || 0,
                    image: room.images?.[0] || hotel.images?.[0] || '',
                    available: room.available !== false && (hotel.availableRooms > 0),
                    features: room.facilities || []
                  });
                });
              } else {
                formattedResults.push({
                  id: hotel._id || hotel.id,
                  type: 'hotel',
                  name: hotel.name,
                  destination: hotel.destination,
                  price: hotel.pricePerNight || 0,
                  rating: hotel.rating || 0,
                  reviews: hotel.totalReviews || 0,
                  image: hotel.images?.[0] || '',
                  available: hotel.availableRooms > 0,
                  features: ['WiFi', 'Parking', 'Room Service']
                });
              }
            });
          }

          if (data.results.transport) {
            data.results.transport.forEach((transport: any) => {
              transport.vehicles?.forEach((vehicle: any) => {
                formattedResults.push({
                  id: vehicle._id || vehicle.id,
                  type: 'transport',
                  name: vehicle.name,
                  destination: 'all',
                  price: vehicle.price,
                  rating: transport.rating || 0,
                  reviews: transport.totalReviews || 0,
                  image: vehicle.images?.[0] || '',
                  available: vehicle.available,
                  features: vehicle.features || []
                });
              });
            });
          }

          if (data.results.packages) {
            data.results.packages.forEach((pkg: any) => {
              formattedResults.push({
                id: pkg._id || pkg.id,
                type: 'package',
                name: pkg.name,
                destination: pkg.destinations?.join(', ') || 'Multiple',
                price: pkg.price,
                rating: pkg.rating || 0,
                reviews: pkg.totalReviews || 0,
                image: pkg.images?.[0] || '',
                available: pkg.available !== false,
                features: pkg.includes || []
              });
            });
          }

          setResults(formattedResults);
        } else {
          console.error('Invalid API response:', data);
          setResults([]);
        }
      } catch (error) {
        console.error('Error fetching search results:', error);
        setResults([]);
      }
    };

    fetchSearchResults();
  }, [filters]);

  const t = {
    title: language === 'en' ? 'Search & Book' : 'تلاش اور بکنگ',
    filters: language === 'en' ? 'Filters' : 'فلٹرز',
    destination: language === 'en' ? 'Destination' : 'منزل',
    type: language === 'en' ? 'Type' : 'قسم',
    all: language === 'en' ? 'All' : 'تمام',
    hotels: language === 'en' ? 'Hotels' : 'ہوٹل',
    transport: language === 'en' ? 'Transport' : 'ٹرانسپورٹ',
    packages: language === 'en' ? 'Packages' : 'پیکجز',
    priceRange: language === 'en' ? 'Price Range' : 'قیمت کی حد',
    minRating: language === 'en' ? 'Minimum Rating' : 'کم سے کم درجہ بندی',
    available: language === 'en' ? 'Available' : 'دستیاب',
    notAvailable: language === 'en' ? 'Not Available' : 'دستیاب نہیں',
    reviews: language === 'en' ? 'reviews' : 'جائزے',
    bookNow: language === 'en' ? 'Book Now' : 'ابھی بک کریں',
    perNight: language === 'en' ? 'per night' : 'فی رات',
    perDay: language === 'en' ? 'per day' : 'فی دن',
    results: language === 'en' ? 'results found' : 'نتائج ملے'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl mb-2">{t.title}</h1>
          <p className="text-gray-600">
            {results.length} {t.results}
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5" />
                  {t.filters}
                </h2>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden text-emerald-600"
                >
                  {showFilters ? 'Hide' : 'Show'}
                </button>
              </div>

              <div className={`space-y-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
                {/* Destination */}
                <div>
                  <label className="block text-sm mb-2">{t.destination}</label>
                  <select
                    value={filters.destination}
                    onChange={(e) => setFilters({ ...filters, destination: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    <option value="">{t.all}</option>
                    <option value="naran">Naran</option>
                    <option value="hunza">Hunza</option>
                    <option value="skardu">Skardu</option>
                  </select>
                </div>

                {/* Type */}
                <div>
                  <label className="block text-sm mb-2">{t.type}</label>
                  <select
                    value={filters.type}
                    onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600"
                  >
                    <option value="all">{t.all}</option>
                    <option value="hotel">{t.hotels}</option>
                    <option value="transport">{t.transport}</option>
                    <option value="package">{t.packages}</option>
                  </select>
                </div>

                {/* Price Range */}
                <div>
                  <label className="block text-sm mb-2">{t.priceRange}</label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="50000"
                      step="1000"
                      value={filters.maxPrice}
                      onChange={(e) => setFilters({ ...filters, maxPrice: parseInt(e.target.value) })}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>PKR 0</span>
                      <span>PKR {filters.maxPrice.toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div>
                  <label className="block text-sm mb-2">{t.minRating}</label>
                  <div className="flex gap-2">
                    {[0, 3, 4, 4.5].map(rating => (
                      <button
                        key={rating}
                        onClick={() => setFilters({ ...filters, minRating: rating })}
                        className={`px-3 py-1.5 rounded-lg border transition-colors ${
                          filters.minRating === rating
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'border-gray-300 hover:border-emerald-600'
                        }`}
                      >
                        {rating === 0 ? t.all : `${rating}+`}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results */}
          <div className="lg:col-span-3 space-y-6">
            {results.map(result => (
              <div key={result.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="grid md:grid-cols-3 gap-6 p-6">
                  {/* Image */}
                  <div className="md:col-span-1">
                    <ImageWithFallback
                      src={result.image}
                      alt={result.name}
                      className="w-full h-48 object-cover rounded-lg"
                    />
                  </div>

                  {/* Info */}
                  <div className="md:col-span-2 flex flex-col">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-xl mb-1">{result.name}</h3>
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span className="capitalize">{result.destination}</span>
                          </div>
                        </div>
                        <div className={`px-3 py-1 rounded-full text-xs ${
                          result.available 
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-red-100 text-red-700'
                        }`}>
                          {result.available ? t.available : t.notAvailable}
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          <span>{result.rating}</span>
                        </div>
                        <span className="text-sm text-gray-600">
                          ({result.reviews} {t.reviews})
                        </span>
                      </div>

                      {/* Features */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {result.features.map((feature, idx) => (
                          <span key={idx} className="px-2 py-1 bg-gray-100 text-sm text-gray-700 rounded">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Price and Action */}
                    <div className="flex items-center justify-between pt-4 border-t">
                      <div>
                        <div className="text-2xl text-emerald-600">
                          PKR {result.price.toLocaleString()}
                        </div>
                      <div className="text-sm text-gray-600">
                        {result.type === 'hotel' ? t.perNight : result.type === 'package' ? 'per package' : t.perDay}
                      </div>
                      </div>
                      <Link
                        to={`/booking/${result.type}/${result.id}`}
                        className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50"
                      >
                        {t.bookNow}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {results.length === 0 && (
              <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl mb-2">
                  {language === 'en' ? 'No results found' : 'کوئی نتیجہ نہیں ملا'}
                </h3>
                <p className="text-gray-600">
                  {language === 'en' 
                    ? 'Try adjusting your filters to see more results'
                    : 'مزید نتائج دیکھنے کے لیے اپنے فلٹرز کو ایڈجسٹ کرنے کی کوشش کریں'}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

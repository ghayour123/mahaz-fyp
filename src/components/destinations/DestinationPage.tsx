import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Cloud, Calendar, Info, Shield, Star, Hotel, Car } from 'lucide-react';
import { AuthContextType } from '../../App';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface DestinationPageProps {
  authContext: AuthContextType;
}

interface Destination {
  slug: string;
  name: string;
  nameUr: string;
  description: string;
  descriptionUr: string;
  image: string;
  bestTime: string;
  bestTimeUr: string;
  latitude: number;
  longitude: number;
  culture: string[];
  cultureUr: string[];
  safety: string[];
  safetyUr: string[];
}

const destinations: Destination[] = [
  {
    slug: 'naran',
    name: 'Naran Valley',
    nameUr: 'ناران وادی',
    description: 'Naran is a medium-sized town in the upper Kaghan Valley in Mansehra District of Khyber Pakhtunkhwa province of Pakistan. It is a popular tourist destination for its stunning natural beauty, surrounded by towering mountains and pristine lakes.',
    descriptionUr: 'ناران خیبر پختونخوا کے ضلع مانسہرہ میں اوپری کاغان وادی میں ایک درمیانے درجے کا قصبہ ہے۔ یہ اپنی شاندار قدرتی خوبصورتی، بلند پہاڑوں اور صاف ستھری جھیلوں سے گھرا ہونے کی وجہ سے ایک مشہور سیاحتی مقام ہے۔',
    image: 'https://images.unsplash.com/photo-1750652885192-8d92d8cc5486?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXJhbiUyMHBha2lzdGFuJTIwbW91bnRhaW5zfGVufDF8fHx8MTc2NDM1NDc0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    bestTime: 'April to October (Summer and early autumn)',
    bestTimeUr: 'اپریل سے اکتوبر (گرمی اور ابتدائی خزاں)',
    latitude: 34.9036,
    longitude: 73.6553,
    culture: [
      'Respect local customs and dress modestly',
      'Ask permission before photographing locals',
      'Support local businesses and handicrafts',
      'Learn basic Urdu/Pashto greetings'
    ],
    cultureUr: [
      'مقامی رسم و رواج کا احترام کریں اور شائستہ لباس پہنیں',
      'مقامی لوگوں کی تصویر لینے سے پہلے اجازت لیں',
      'مقامی کاروبار اور دستکاری کی مدد کریں',
      'بنیادی اردو/پشتو سلام سیکھیں'
    ],
    safety: [
      'Carry ID documents at all times',
      'Use verified transport for mountain roads',
      'Check weather before traveling to high-altitude areas',
      'Keep emergency contacts saved',
      'Travel in groups when possible'
    ],
    safetyUr: [
      'شناختی دستاویزات ہمیشہ ساتھ رکھیں',
      'پہاڑی سڑکوں کے لیے تصدیق شدہ ٹرانسپورٹ استعمال کریں',
      'اونچائی والے علاقوں میں جانے سے پہلے موسم چیک کریں',
      'ہنگامی رابطے محفوظ رکھیں',
      'ممکن ہو تو گروپ میں سفر کریں'
    ]
  },
  {
    slug: 'hunza',
    name: 'Hunza Valley',
    nameUr: 'ہنزہ وادی',
    description: 'Hunza is a mountainous valley in the northern part of Pakistan. Once an independent principality, Hunza is now part of Gilgit-Baltistan. Known for its breathtaking beauty, ancient forts, and hospitable people.',
    descriptionUr: 'ہنزہ پاکستان کے شمالی حصے میں ایک پہاڑی وادی ہے۔ کبھی ایک آزاد ریاست، ہنزہ اب گلگت بلتستان کا حصہ ہے۔ اپنی دلکش خوبصورتی، قدیم قلعوں اور مہمان نواز لوگوں کے لیے مشہور ہے۔',
    image: 'https://images.unsplash.com/photo-1715338385730-2329158cf659?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxodW56YSUyMHZhbGxleSUyMHBha2lzdGFufGVufDF8fHx8MTc2NDM1MzY3OHww&ixlib=rb-4.1.0&q=80&w=1080',
    bestTime: 'March to November',
    bestTimeUr: 'مارچ سے نومبر',
    latitude: 36.3167,
    longitude: 74.6500,
    culture: [
      'Visit ancient forts and heritage sites',
      'Taste local organic fruits and nuts',
      'Learn about Ismaili culture',
      'Respect religious sites and customs'
    ],
    cultureUr: [
      'قدیم قلعوں اور ثقافتی مقامات کا دورہ کریں',
      'مقامی نامیاتی پھل اور خشک میوہ جات چکھیں',
      'اسماعیلی ثقافت کے بارے میں جانیں',
      'مذہبی مقامات اور رسومات کا احترام کریں'
    ],
    safety: [
      'Acclimatize properly to high altitude',
      'Hire local guides for trekking',
      'Inform hotel about your itinerary',
      'Carry altitude sickness medication',
      'Stay updated on road conditions'
    ],
    safetyUr: [
      'زیادہ اونچائی کے لیے مناسب طریقے سے عادت ڈالیں',
      'ٹریکنگ کے لیے مقامی گائیڈ کرایہ پر لیں',
      'ہوٹل کو اپنے سفر نامے کے بارے میں بتائیں',
      'بلندی کی بیماری کی دوائی ساتھ رکھیں',
      'سڑک کی حالت پر اپ ڈیٹ رہیں'
    ]
  },
  {
    slug: 'skardu',
    name: 'Skardu',
    nameUr: 'سکردو',
    description: 'Skardu is the capital of Skardu District and the Baltistan Division. It is located in Gilgit-Baltistan, Pakistan, and serves as a major tourism hub with access to four of the fourteen eight-thousander peaks.',
    descriptionUr: 'سکردو ضلع سکردو اور بلتستان ڈویژن کا دارالحکومت ہے۔ یہ پاکستان کے گلگت بلتستان میں واقع ہے اور چودہ آٹھ ہزاری چوٹیوں میں سے چار تک رسائی کے ساتھ ایک اہم سیاحتی مرکز کے طور پر کام کرتا ہے۔',
    image: 'https://images.unsplash.com/photo-1627670477078-522cecf4fdfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2FyZHUlMjBwYWtpc3RhbiUyMGxha2V8ZW58MXx8fHwxNzY0MzU0NzUxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    bestTime: 'April to October',
    bestTimeUr: 'اپریل سے اکتوبر',
    latitude: 35.2979,
    longitude: 75.6339,
    culture: [
      'Experience Balti culture and cuisine',
      'Visit historical Buddha rock carvings',
      'Respect mountaineering traditions',
      'Support sustainable tourism practices'
    ],
    cultureUr: [
      'بلتی ثقافت اور کھانوں کا تجربہ کریں',
      'تاریخی بدھ چٹان کی نقاشی دیکھیں',
      'کوہ پیمائی کی روایات کا احترام کریں',
      'پائیدار سیاحت کے طریقوں کی حمایت کریں'
    ],
    safety: [
      'Register with local tourism authorities',
      'Use experienced guides for trekking',
      'Carry emergency supplies',
      'Check permits for restricted areas',
      'Monitor weather conditions closely'
    ],
    safetyUr: [
      'مقامی سیاحتی حکام کے ساتھ رجسٹر کریں',
      'ٹریکنگ کے لیے تجربہ کار گائیڈز استعمال کریں',
      'ہنگامی سامان ساتھ رکھیں',
      'محدود علاقوں کے لیے اجازت نامے چیک کریں',
      'موسم کی حالت کی قریب سے نگرانی کریں'
    ]
  }
];

export function DestinationPage({ authContext }: DestinationPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const [weather, setWeather] = useState<any>(null);
  const [destination, setDestination] = useState<Destination | null>(null);
  const { language } = authContext;

  useEffect(() => {
    const fetchDestination = async () => {
      if (!slug) return;
      
      try {
        const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';
        const response = await fetch(`${API_URL}/destinations/${slug}`);
        const data = await response.json();

        if (data.success && data.destination) {
          setDestination(data.destination);
        } else {
          const fallback = destinations.find(d => d.slug === slug);
          setDestination(fallback || null);
        }
      } catch (error) {
        const fallback = destinations.find(d => d.slug === slug);
        setDestination(fallback || null);
      }
    };

    fetchDestination();
  }, [slug]);

  useEffect(() => {
    const fetchWeather = async () => {
      if (!destination || !slug) return;
      
      try {
        const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5001/api';
        const response = await fetch(`${API_URL}/destinations/${slug}/weather`);
        const data = await response.json();

        if (data.success && data.weather) {
          setWeather({
            temp: data.weather.temp,
            condition: data.weather.conditions,
            conditionUr: data.weather.conditions,
            humidity: data.weather.humidity,
            wind: data.weather.windSpeed
          });
        }
      } catch (error) {
      }
    };

    fetchWeather();
  }, [destination, slug]);

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl mb-4">Destination not found</h1>
          <Link to="/" className="text-emerald-600 hover:text-emerald-700">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  const t = {
    bestTime: language === 'en' ? 'Best Time to Visit' : 'جانے کا بہترین وقت',
    weather: language === 'en' ? 'Current Weather' : 'موجودہ موسم',
    temp: language === 'en' ? 'Temperature' : 'درجہ حرارت',
    humidity: language === 'en' ? 'Humidity' : 'نمی',
    wind: language === 'en' ? 'Wind' : 'ہوا',
    location: language === 'en' ? 'Location' : 'مقام',
    culture: language === 'en' ? 'Culture & Tips' : 'ثقافت اور تجاویز',
    safety: language === 'en' ? 'Safety Guidelines' : 'حفاظتی رہنما خطوط',
    bookHotel: language === 'en' ? 'Book Hotels' : 'ہوٹل بک کریں',
    bookTransport: language === 'en' ? 'Book Transport' : 'ٹرانسپورٹ بک کریں'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="relative h-96 overflow-hidden">
        <ImageWithFallback
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-5xl text-white mb-2">
              {language === 'en' ? destination.name : destination.nameUr}
            </h1>
            <div className="flex items-center gap-2 text-white/90">
              <MapPin className="w-5 h-5" />
              <span>Pakistan</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <p className="text-lg text-gray-700 leading-relaxed">
                {language === 'en' ? destination.description : destination.descriptionUr}
              </p>
            </div>

            {/* Best Time to Visit */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <div className="flex items-center gap-3 mb-4">
                <Calendar className="w-6 h-6 text-emerald-600" />
                <h2 className="text-2xl">{t.bestTime}</h2>
              </div>
              <p className="text-gray-700">
                {language === 'en' ? destination.bestTime : destination.bestTimeUr}
              </p>
            </div>

            {/* Culture Tips */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <div className="flex items-center gap-3 mb-4">
                <Info className="w-6 h-6 text-emerald-600" />
                <h2 className="text-2xl">{t.culture}</h2>
              </div>
              <ul className="space-y-2">
                {(language === 'en' ? destination.culture : destination.cultureUr).map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-700">
                    <Star className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Safety Guidelines */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <div className="flex items-center gap-3 mb-4">
                <Shield className="w-6 h-6 text-red-600" />
                <h2 className="text-2xl">{t.safety}</h2>
              </div>
              <ul className="space-y-2">
                {(language === 'en' ? destination.safety : destination.safetyUr).map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-700">
                    <Shield className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Map */}
            <div className="bg-white rounded-xl shadow-sm p-8">
              <div className="flex items-center gap-3 mb-4">
                <MapPin className="w-6 h-6 text-emerald-600" />
                <h2 className="text-2xl">{t.location}</h2>
              </div>
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                <iframe
                  src={`https://www.google.com/maps?q=${destination.latitude},${destination.longitude}&hl=en&z=12&output=embed`}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                ></iframe>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Coordinates: {destination.latitude}, {destination.longitude}
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Weather Card */}
            {weather && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Cloud className="w-6 h-6 text-blue-600" />
                  <h3 className="text-xl">{t.weather}</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">{t.temp}</span>
                    <span className="text-2xl">{weather.temp}°C</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">
                      {language === 'en' ? weather.condition : weather.conditionUr}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">{t.humidity}</span>
                    <span>{weather.humidity}%</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">{t.wind}</span>
                    <span>{weather.wind} km/h</span>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Actions */}
            <div className="bg-emerald-600 text-white rounded-xl shadow-sm p-6">
              <h3 className="text-xl mb-4">
                {language === 'en' ? 'Plan Your Trip' : 'اپنے سفر کی منصوبہ بندی کریں'}
              </h3>
              <div className="space-y-3">
                <Link
                  to={`/search?destination=${slug}&type=hotel`}
                  className="flex items-center gap-3 px-4 py-3 bg-white text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors"
                >
                  <Hotel className="w-5 h-5" />
                  <span>{t.bookHotel}</span>
                </Link>
                <Link
                  to={`/search?destination=${slug}&type=transport`}
                  className="flex items-center gap-3 px-4 py-3 bg-white text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors"
                >
                  <Car className="w-5 h-5" />
                  <span>{t.bookTransport}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
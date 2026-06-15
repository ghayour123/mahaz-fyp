import { Link } from 'react-router-dom';
import { Search, Mountain, Hotel, Car, MapPin, Shield, Star, TrendingUp } from 'lucide-react';
import { AuthContextType } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  authContext: AuthContextType;
}

export function HomePage({ authContext }: HomePageProps) {
  const { language } = authContext;

  const translations = {
    en: {
      hero: {
        title: 'Discover the Majestic Beauty of Northern Pakistan',
        subtitle: 'Experience breathtaking landscapes, authentic culture, and adventure in Naran, Hunza, and Skardu',
        cta: 'Explore Destinations',
        search: 'Search & Book Now'
      },
      destinations: {
        title: 'Featured Destinations',
        naran: {
          name: 'Naran Valley',
          desc: 'Stunning lakes and lush green meadows'
        },
        hunza: {
          name: 'Hunza Valley',
          desc: 'Ancient forts and dramatic mountain views'
        },
        skardu: {
          name: 'Skardu',
          desc: 'Gateway to K2 and pristine lakes'
        }
      },
      services: {
        title: 'Our Services',
        accommodation: {
          title: 'Accommodation',
          desc: 'Verified hotels with real-time availability and instant booking'
        },
        transport: {
          title: 'Transport',
          desc: 'Off-road 4x4 vehicles for mountain terrain with experienced drivers'
        },
        packages: {
          title: 'Tour Packages',
          desc: 'Pre-designed and customizable tours for every budget'
        }
      },
      features: {
        title: 'Why Choose Us',
        verified: {
          title: 'Verified Partners',
          desc: 'All hotels and transport partners are admin-approved and verified'
        },
        realtime: {
          title: 'Real-time Booking',
          desc: 'Live availability and instant confirmation for all bookings'
        },
        safety: {
          title: 'Safety First',
          desc: 'GPS-enabled complaint system and emergency contact access'
        },
        reviews: {
          title: 'Trusted Reviews',
          desc: 'Authentic reviews from verified travelers'
        }
      },
      stats: {
        destinations: 'Destinations',
        hotels: 'Partner Hotels',
        vehicles: 'Transport Vehicles',
        reviews: 'Happy Travelers'
      }
    },
    ur: {
      hero: {
        title: 'شمالی پاکستان کی شاندار خوبصورتی دریافت کریں',
        subtitle: 'ناران، ہنزہ اور سکردو میں دلکش مناظر، مستند ثقافت اور مہم جوئی کا تجربہ کریں',
        cta: 'منزلیں دریافت کریں',
        search: 'تلاش اور بک کریں'
      },
      destinations: {
        title: 'نمایاں منزلیں',
        naran: {
          name: 'ناران وادی',
          desc: 'خوبصورت جھیلیں اور سر سبز میدان'
        },
        hunza: {
          name: 'ہنزہ وادی',
          desc: 'قدیم قلعے اور شاندار پہاڑی نظارے'
        },
        skardu: {
          name: 'سکردو',
          desc: 'کے ٹو کا دروازہ اور صاف ستھری جھیلیں'
        }
      },
      services: {
        title: 'ہماری خدمات',
        accommodation: {
          title: 'رہائش',
          desc: 'تصدیق شدہ ہوٹل فوری دستیابی اور بکنگ کے ساتھ'
        },
        transport: {
          title: 'نقل و حمل',
          desc: 'پہاڑی علاقوں کے لیے آف روڈ گاڑیاں تجربہ کار ڈرائیوروں کے ساتھ'
        },
        packages: {
          title: 'ٹور پیکجز',
          desc: 'ہر بجٹ کے لیے پہلے سے تیار اور حسب ضرورت ٹور'
        }
      },
      features: {
        title: 'ہمیں کیوں منتخب کریں',
        verified: {
          title: 'تصدیق شدہ پارٹنرز',
          desc: 'تمام ہوٹل اور ٹرانسپورٹ پارٹنرز ایڈمن کی طرف سے منظور شدہ ہیں'
        },
        realtime: {
          title: 'فوری بکنگ',
          desc: 'تمام بکنگز کے لیے لائیو دستیابی اور فوری تصدیق'
        },
        safety: {
          title: 'حفاظت پہلے',
          desc: 'جی پی ایس شکایت کا نظام اور ہنگامی رابطے'
        },
        reviews: {
          title: 'قابل اعتماد جائزے',
          desc: 'تصدیق شدہ سیاحوں کے مستند جائزے'
        }
      },
      stats: {
        destinations: 'منزلیں',
        hotels: 'پارٹنر ہوٹل',
        vehicles: 'ٹرانسپورٹ گاڑیاں',
        reviews: 'خوش سیاح'
      }
    }
  };

  const t = translations[language];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1683549208084-8a49be9408ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWtpc3RhbiUyMG5vcnRoZXJuJTIwYXJlYXN8ZW58MXx8fHwxNzY0MzU0NzYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Northern Pakistan"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center text-white">
          <h1 className="text-5xl md:text-6xl mb-6">{t.hero.title}</h1>
          <p className="text-xl mb-8 text-gray-200">{t.hero.subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/destination/naran"
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors inline-flex items-center justify-center gap-2"
            >
              <Mountain className="w-5 h-5" />
              {t.hero.cta}
            </Link>
            <Link
              to="/search"
              className="px-8 py-4 bg-white text-gray-900 hover:bg-gray-100 rounded-lg transition-colors inline-flex items-center justify-center gap-2"
            >
              <Search className="w-5 h-5" />
              {t.hero.search}
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl mb-2">12+</div>
              <div className="text-emerald-100">{t.stats.destinations}</div>
            </div>
            <div>
              <div className="text-4xl mb-2">150+</div>
              <div className="text-emerald-100">{t.stats.hotels}</div>
            </div>
            <div>
              <div className="text-4xl mb-2">80+</div>
              <div className="text-emerald-100">{t.stats.vehicles}</div>
            </div>
            <div>
              <div className="text-4xl mb-2">5000+</div>
              <div className="text-emerald-100">{t.stats.reviews}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl text-center mb-12 text-gray-900">{t.destinations.title}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Link to="/destination/naran" className="group">
              <div className="relative h-80 rounded-xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1750652885192-8d92d8cc5486?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXJhbiUyMHBha2lzdGFuJTIwbW91bnRhaW5zfGVufDF8fHx8MTc2NDM1NDc0Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Naran Valley"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-2xl text-white mb-2">{t.destinations.naran.name}</h3>
                  <p className="text-gray-200">{t.destinations.naran.desc}</p>
                </div>
              </div>
            </Link>

            <Link to="/destination/hunza" className="group">
              <div className="relative h-80 rounded-xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1715338385730-2329158cf659?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxodW56YSUyMHZhbGxleSUyMHBha2lzdGFufGVufDF8fHx8MTc2NDM1MzY3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Hunza Valley"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-2xl text-white mb-2">{t.destinations.hunza.name}</h3>
                  <p className="text-gray-200">{t.destinations.hunza.desc}</p>
                </div>
              </div>
            </Link>

            <Link to="/destination/skardu" className="group">
              <div className="relative h-80 rounded-xl overflow-hidden shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1627670477078-522cecf4fdfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2FyZHUlMjBwYWtpc3RhbiUyMGxha2V8ZW58MXx8fHwxNzY0MzU0NzUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Skardu"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-2xl text-white mb-2">{t.destinations.skardu.name}</h3>
                  <p className="text-gray-200">{t.destinations.skardu.desc}</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl text-center mb-12 text-gray-900">{t.services.title}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <Hotel className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl mb-3 text-gray-900">{t.services.accommodation.title}</h3>
              <p className="text-gray-600">{t.services.accommodation.desc}</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <Car className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl mb-3 text-gray-900">{t.services.transport.title}</h3>
              <p className="text-gray-600">{t.services.transport.desc}</p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-emerald-100 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-2xl mb-3 text-gray-900">{t.services.packages.title}</h3>
              <p className="text-gray-600">{t.services.packages.desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl text-center mb-12 text-gray-900">{t.features.title}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl mb-2 text-gray-900">{t.features.verified.title}</h3>
              <p className="text-gray-600">{t.features.verified.desc}</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl mb-2 text-gray-900">{t.features.realtime.title}</h3>
              <p className="text-gray-600">{t.features.realtime.desc}</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl mb-2 text-gray-900">{t.features.safety.title}</h3>
              <p className="text-gray-600">{t.features.safety.desc}</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl mb-2 text-gray-900">{t.features.reviews.title}</h3>
              <p className="text-gray-600">{t.features.reviews.desc}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

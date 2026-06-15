import { Mountain, Shield, Users, Award, Heart, MapPin } from 'lucide-react';
import { AuthContextType } from '../../App';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface AboutPageProps {
  authContext: AuthContextType;
}

export function AboutPage({ authContext }: AboutPageProps) {
  const { language } = authContext;

  const t = {
    title: language === 'en' ? 'About Us' : 'ہمارے بارے میں',
    subtitle: language === 'en' 
      ? 'Your trusted partner for exploring Northern Pakistan'
      : 'شمالی پاکستان کی تلاش کے لیے آپ کا قابل اعتماد ساتھی',
    mission: language === 'en' ? 'Our Mission' : 'ہمارا مقصد',
    missionText: language === 'en'
      ? 'To make the breathtaking beauty of Northern Pakistan accessible to everyone through safe, verified, and seamless travel experiences.'
      : 'محفوظ، تصدیق شدہ، اور ہموار سفری تجربات کے ذریعے شمالی پاکستان کی دلکش خوبصورتی کو سب کے لیے قابل رسائی بنانا۔',
    vision: language === 'en' ? 'Our Vision' : 'ہماری وژن',
    visionText: language === 'en'
      ? 'To become the leading tourism platform in Pakistan, promoting sustainable tourism while preserving the natural beauty and culture of Northern areas.'
      : 'پاکستان میں سرکردہ سیاحتی پلیٹ فارم بننا، قدرتی خوبصورتی اور شمالی علاقوں کی ثقافت کو محفوظ رکھتے ہوئے پائیدار سیاحت کو فروغ دینا۔',
    values: language === 'en' ? 'Our Values' : 'ہماری اقدار',
    value1Title: language === 'en' ? 'Safety First' : 'حفاظت پہلے',
    value1Text: language === 'en' 
      ? 'All partners are verified and GPS complaint system ensures traveler safety'
      : 'تمام پارٹنرز تصدیق شدہ ہیں اور جی پی ایس شکایت کا نظام سیاحوں کی حفاظت کو یقینی بناتا ہے',
    value2Title: language === 'en' ? 'Verified Partners' : 'تصدیق شدہ پارٹنرز',
    value2Text: language === 'en'
      ? 'Every hotel and transport partner goes through admin approval process'
      : 'ہر ہوٹل اور ٹرانسپورٹ پارٹنر ایڈمن کی منظوری کے عمل سے گزرتا ہے',
    value3Title: language === 'en' ? 'Community Focus' : 'کمیونٹی پر توجہ',
    value3Text: language === 'en'
      ? 'Supporting local businesses and promoting authentic cultural experiences'
      : 'مقامی کاروباروں کی مدد اور مستند ثقافتی تجربات کو فروغ دینا',
    value4Title: language === 'en' ? 'Excellence' : 'بہترین کارکردگی',
    value4Text: language === 'en'
      ? 'Commitment to providing the best travel experience with 24/7 support'
      : '24/7 سپورٹ کے ساتھ بہترین سفری تجربہ فراہم کرنے کا عزم',
    team: language === 'en' ? 'Our Team' : 'ہماری ٹیم',
    teamText: language === 'en'
      ? 'A dedicated team of travel enthusiasts, local experts, and technology professionals working together to transform tourism in Pakistan.'
      : 'سفر کے شوقین افراد، مقامی ماہرین، اور ٹیکنالوجی کے پیشہ ور افراد کی ایک سرشار ٹیم جو پاکستان میں سیاحت کو تبدیل کرنے کے لیے مل کر کام کر رہی ہے۔',
    stats: language === 'en' ? 'Our Impact' : 'ہمارا اثر',
    stat1: language === 'en' ? 'Happy Travelers' : 'خوش سیاح',
    stat2: language === 'en' ? 'Verified Partners' : 'تصدیق شدہ پارٹنرز',
    stat3: language === 'en' ? 'Destinations' : 'منزلیں',
    stat4: language === 'en' ? 'Years Experience' : 'سال کا تجربہ',
    contact: language === 'en' ? 'Get in Touch' : 'رابطے میں رہیں',
    contactText: language === 'en'
      ? 'Have questions? Our team is here to help you plan your perfect Northern Pakistan adventure.'
      : 'سوالات ہیں؟ ہماری ٹیم آپ کے کامل شمالی پاکستان مہم جوئی کی منصوبہ بندی میں مدد کے لیے یہاں ہے۔'
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="relative h-96 overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1683549208084-8a49be9408ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYWtpc3RhbiUyMG5vcnRoZXJuJTIwYXJlYXN8ZW58MXx8fHwxNzY0MzU0NzYxfDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Northern Pakistan"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/40"></div>
        <div className="absolute inset-0 flex items-center justify-center text-center text-white px-4">
          <div>
            <h1 className="text-5xl mb-4">{t.title}</h1>
            <p className="text-xl text-gray-200 max-w-2xl mx-auto">{t.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="flex items-center gap-3 mb-4">
              <Mountain className="w-8 h-8 text-emerald-600" />
              <h2 className="text-2xl">{t.mission}</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">{t.missionText}</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-8 h-8 text-emerald-600" />
              <h2 className="text-2xl">{t.vision}</h2>
            </div>
            <p className="text-gray-700 leading-relaxed">{t.visionText}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-emerald-600 text-white rounded-xl shadow-lg p-12 mb-16">
          <h2 className="text-3xl text-center mb-12">{t.stats}</h2>
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl mb-2">5000+</div>
              <div className="text-emerald-100">{t.stat1}</div>
            </div>
            <div>
              <div className="text-5xl mb-2">230+</div>
              <div className="text-emerald-100">{t.stat2}</div>
            </div>
            <div>
              <div className="text-5xl mb-2">12+</div>
              <div className="text-emerald-100">{t.stat3}</div>
            </div>
            <div>
              <div className="text-5xl mb-2">5+</div>
              <div className="text-emerald-100">{t.stat4}</div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="text-3xl text-center mb-12">{t.values}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-red-600" />
              </div>
              <h3 className="text-xl mb-3">{t.value1Title}</h3>
              <p className="text-gray-600 text-sm">{t.value1Text}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl mb-3">{t.value2Title}</h3>
              <p className="text-gray-600 text-sm">{t.value2Text}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl mb-3">{t.value3Title}</h3>
              <p className="text-gray-600 text-sm">{t.value3Text}</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-8 text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-xl mb-3">{t.value4Title}</h3>
              <p className="text-gray-600 text-sm">{t.value4Text}</p>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="bg-white rounded-xl shadow-sm p-12 mb-16">
          <h2 className="text-3xl text-center mb-6">{t.team}</h2>
          <p className="text-gray-700 text-center max-w-3xl mx-auto leading-relaxed">
            {t.teamText}
          </p>
        </div>

        {/* Contact CTA */}
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl shadow-lg p-12 text-center text-white">
          <h2 className="text-3xl mb-4">{t.contact}</h2>
          <p className="text-xl mb-8 text-emerald-100">{t.contactText}</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:info@northernpaktours.pk"
              className="px-8 py-4 bg-white text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors inline-flex items-center justify-center gap-2"
            >
              Email Us
            </a>
            <a
              href="tel:+923001234567"
              className="px-8 py-4 bg-emerald-700 text-white rounded-lg hover:bg-emerald-800 transition-colors inline-flex items-center justify-center gap-2"
            >
              Call Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

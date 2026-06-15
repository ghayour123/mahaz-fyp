import { useState } from 'react';
import { Search, ChevronDown, ChevronUp, BookOpen, Phone, Mail, MessageCircle } from 'lucide-react';
import { AuthContextType } from '../../App';

interface HelpPageProps {
  authContext: AuthContextType;
}

interface FAQ {
  question: string;
  answer: string;
  category: string;
}

export function HelpPage({ authContext }: HelpPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const { language } = authContext;

  const t = {
    title: language === 'en' ? 'Help Center' : 'مدد کا مرکز',
    subtitle: language === 'en' ? 'Find answers to common questions' : 'عام سوالات کے جوابات تلاش کریں',
    search: language === 'en' ? 'Search for help...' : 'مدد تلاش کریں...',
    categories: language === 'en' ? 'Categories' : 'زمرہ جات',
    booking: language === 'en' ? 'Booking' : 'بکنگ',
    payment: language === 'en' ? 'Payment' : 'ادائیگی',
    safety: language === 'en' ? 'Safety' : 'حفاظت',
    account: language === 'en' ? 'Account' : 'اکاؤنٹ',
    general: language === 'en' ? 'General' : 'عمومی',
    contact: language === 'en' ? 'Still need help?' : 'اب بھی مدد کی ضرورت ہے؟',
    contactText: language === 'en' 
      ? 'Our support team is available 24/7 to assist you'
      : 'ہماری سپورٹ ٹیم آپ کی مدد کے لیے 24/7 دستیاب ہے',
    email: language === 'en' ? 'Email Support' : 'ای میل سپورٹ',
    phone: language === 'en' ? 'Call Us' : 'ہمیں کال کریں',
    chat: language === 'en' ? 'Live Chat' : 'لائیو چیٹ'
  };

  const faqs: FAQ[] = [
    {
      category: 'booking',
      question: language === 'en' 
        ? 'How do I make a booking?'
        : 'میں بکنگ کیسے کروں؟',
      answer: language === 'en'
        ? 'Go to Search & Book page, select your destination, choose dates, and select from available hotels or transport. Follow the step-by-step booking process and you\'ll receive instant confirmation via email.'
        : 'سرچ اینڈ بک پیج پر جائیں، اپنی منزل منتخب کریں، تاریخیں منتخب کریں، اور دستیاب ہوٹلوں یا ٹرانسپورٹ میں سے منتخب کریں۔ قدم بہ قدم بکنگ کے عمل پر عمل کریں اور آپ کو ای میل کے ذریعے فوری تصدیق موصول ہوگی۔'
    },
    {
      category: 'booking',
      question: language === 'en'
        ? 'Can I cancel my booking?'
        : 'کیا میں اپنی بکنگ منسوخ کر سکتا ہوں؟',
      answer: language === 'en'
        ? 'Yes, cancellation policies vary by partner. Most hotels allow free cancellation up to 48 hours before check-in. Transport bookings can be cancelled up to 24 hours before. Check specific terms during booking.'
        : 'ہاں، منسوخی کی پالیسیاں پارٹنر کے لحاظ سے مختلف ہوتی ہیں۔ زیادہ تر ہوٹل چیک ان سے 48 گھنٹے پہلے تک مفت منسوخی کی اجازت دیتے ہیں۔ ٹرانسپورٹ بکنگز 24 گھنٹے پہلے منسوخ کی جا سکتی ہیں۔'
    },
    {
      category: 'payment',
      question: language === 'en'
        ? 'What payment methods do you accept?'
        : 'آپ کون سے ادائیگی کے طریقے قبول کرتے ہیں؟',
      answer: language === 'en'
        ? 'We accept all major credit/debit cards through secure Stripe payment processing. Your payment information is encrypted and never stored on our servers.'
        : 'ہم محفوظ سٹرائپ ادائیگی کی کارروائی کے ذریعے تمام بڑے کریڈٹ/ڈیبٹ کارڈز قبول کرتے ہیں۔ آپ کی ادائیگی کی معلومات خفیہ کردہ ہیں اور کبھی ہمارے سرورز پر محفوظ نہیں کی جاتیں۔'
    },
    {
      category: 'payment',
      question: language === 'en'
        ? 'When will I be charged?'
        : 'مجھ سے کب چارج کیا جائے گا؟',
      answer: language === 'en'
        ? 'Payment is processed immediately upon booking confirmation. You will receive a payment receipt via email. For cancellations, refunds are processed within 5-7 business days.'
        : 'بکنگ کی تصدیق کے فوراً بعد ادائیگی کی کارروائی کی جاتی ہے۔ آپ کو ای میل کے ذریعے ادائیگی کی رسید موصول ہوگی۔ منسوخی کے لیے، رقم کی واپسی 5-7 کاروباری دنوں میں کی جاتی ہے۔'
    },
    {
      category: 'safety',
      question: language === 'en'
        ? 'How are partners verified?'
        : 'پارٹنرز کی تصدیق کیسے کی جاتی ہے؟',
      answer: language === 'en'
        ? 'All hotel and transport partners must complete a verification process including document submission, background checks, and admin approval. Only verified partners can accept bookings.'
        : 'تمام ہوٹل اور ٹرانسپورٹ پارٹنرز کو دستاویزات جمع کرانے، بیک گراؤنڈ چیکس، اور ایڈمن کی منظوری سمیت تصدیقی عمل مکمل کرنا ہوگا۔ صرف تصدیق شدہ پارٹنرز بکنگ قبول کر سکتے ہیں۔'
    },
    {
      category: 'safety',
      question: language === 'en'
        ? 'What if I have a safety concern during my trip?'
        : 'اگر میرے سفر کے دوران کوئی حفاظتی تشویش ہو تو کیا کریں؟',
      answer: language === 'en'
        ? 'Use our GPS-enabled complaint system to report any issues. Your location is automatically recorded and sent to local authorities and our admin team for immediate action. Emergency contacts: Police 15, Ambulance 1122.'
        : 'کسی بھی مسئلے کی اطلاع دینے کے لیے ہمارا جی پی ایس فعال شکایت کا نظام استعمال کریں۔ آپ کا مقام خود بخود ریکارڈ ہو جاتا ہے اور فوری کارروائی کے لیے مقامی حکام اور ہماری ایڈمن ٹیم کو بھیج دیا جاتا ہے۔'
    },
    {
      category: 'account',
      question: language === 'en'
        ? 'How do I create an account?'
        : 'میں اکاؤنٹ کیسے بناؤں؟',
      answer: language === 'en'
        ? 'Click Sign Up in the header, choose your account type (Traveler, Hotel Partner, or Transport Partner), fill in your details, and verify your email. Travelers are approved instantly, while partner accounts require admin approval.'
        : 'ہیڈر میں سائن اپ پر کلک کریں، اپنا اکاؤنٹ کی قسم منتخب کریں (سیاح، ہوٹل پارٹنر، یا ٹرانسپورٹ پارٹنر)، اپنی تفصیلات بھریں، اور اپنی ای میل کی تصدیق کریں۔'
    },
    {
      category: 'account',
      question: language === 'en'
        ? 'I forgot my password, what should I do?'
        : 'میں اپنا پاس ورڈ بھول گیا، مجھے کیا کرنا چاہیے؟',
      answer: language === 'en'
        ? 'Click on "Forgot Password" on the login page, enter your email, and we\'ll send you a secure link to reset your password. The link is valid for 24 hours.'
        : 'لاگ ان پیج پر "پاس ورڈ بھول گئے" پر کلک کریں، اپنی ای میل درج کریں، اور ہم آپ کو اپنا پاس ورڈ ری سیٹ کرنے کے لیے ایک محفوظ لنک بھیجیں گے۔'
    },
    {
      category: 'general',
      question: language === 'en'
        ? 'What is the best time to visit Northern Pakistan?'
        : 'شمالی پاکستان جانے کا بہترین وقت کیا ہے؟',
      answer: language === 'en'
        ? 'The best time is April to October when roads are clear and weather is pleasant. Winter (November-March) can be harsh with road closures, but offers unique snow experiences in some areas.'
        : 'بہترین وقت اپریل سے اکتوبر ہے جب سڑکیں صاف ہوتی ہیں اور موسم خوشگوار ہوتا ہے۔ سردی (نومبر-مارچ) سخت ہو سکتی ہے لیکن کچھ علاقوں میں منفرد برف کے تجربات پیش کرتی ہے۔'
    },
    {
      category: 'general',
      question: language === 'en'
        ? 'Do I need special permits for Northern areas?'
        : 'کیا شمالی علاقوں کے لیے خصوصی اجازت نامے کی ضرورت ہے؟',
      answer: language === 'en'
        ? 'For most tourist destinations like Naran, Hunza, and Skardu, no special permits are required for Pakistani nationals. Foreign tourists may need NOC (No Objection Certificate) for certain areas. Check with our support team for specific requirements.'
        : 'ناران، ہنزہ، اور سکردو جیسی زیادہ تر سیاحتی منزلوں کے لیے، پاکستانی شہریوں کے لیے کوئی خاص اجازت نامے کی ضرورت نہیں ہے۔'
    }
  ];

  const filteredFAQs = faqs.filter(faq => 
    faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const categories = Array.from(new Set(faqs.map(faq => faq.category)));

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl mb-4">{t.title}</h1>
          <p className="text-xl text-gray-600 mb-8">{t.subtitle}</p>

          {/* Search */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.search}
              className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-600 text-lg"
            />
          </div>
        </div>

        {/* FAQs */}
        <div className="space-y-4 mb-12">
          {filteredFAQs.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <button
                onClick={() => setExpandedId(expandedId === idx ? null : idx)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs rounded-full">
                    {faq.category}
                  </span>
                  <span className="text-left">{faq.question}</span>
                </div>
                {expandedId === idx ? (
                  <ChevronUp className="w-5 h-5 text-gray-500" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-500" />
                )}
              </button>
              {expandedId === idx && (
                <div className="px-6 py-4 border-t bg-gray-50">
                  <p className="text-gray-700 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Contact Support */}
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl shadow-lg p-8 text-white">
          <h2 className="text-2xl mb-2">{t.contact}</h2>
          <p className="text-emerald-100 mb-6">{t.contactText}</p>

          <div className="grid md:grid-cols-3 gap-4">
            <a
              href="mailto:support@northernpaktours.pk"
              className="flex items-center gap-3 px-4 py-3 bg-white text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>{t.email}</span>
            </a>
            <a
              href="tel:+923001234567"
              className="flex items-center gap-3 px-4 py-3 bg-white text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>{t.phone}</span>
            </a>
            <button className="flex items-center gap-3 px-4 py-3 bg-white text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors">
              <MessageCircle className="w-5 h-5" />
              <span>{t.chat}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

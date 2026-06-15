const mongoose = require('mongoose');
require('dotenv').config();
const Destination = require('../models/Destination');

const destinations = [
  {
    slug: 'naran',
    name: 'Naran Valley',
    nameUr: 'ناران وادی',
    description: 'Naran is a medium-sized town in the upper Kaghan Valley in Mansehra District of Khyber Pakhtunkhwa province of Pakistan. It is a popular tourist destination for its stunning natural beauty, surrounded by towering mountains and pristine lakes.',
    descriptionUr: 'ناران خیبر پختونخوا کے ضلع مانسہرہ میں اوپری کاغان وادی میں ایک درمیانے درجے کا قصبہ ہے۔ یہ اپنی شاندار قدرتی خوبصورتی، بلند پہاڑوں اور صاف ستھری جھیلوں سے گھرا ہونے کی وجہ سے ایک مشہور سیاحتی مقام ہے۔',
    image: 'https://images.unsplash.com/photo-1750652885192-8d92d8cc5486',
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
    image: 'https://images.unsplash.com/photo-1715338385730-2329158cf659',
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
    image: 'https://images.unsplash.com/photo-1627670477078-522cecf4fdfd',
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

const seedDestinations = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    for (const dest of destinations) {
      const exists = await Destination.findOne({ slug: dest.slug });
      if (!exists) {
        await Destination.create(dest);
        console.log(`Created destination: ${dest.name}`);
      } else {
        console.log(`Destination already exists: ${dest.name}`);
      }
    }

    console.log('Destinations seeded successfully');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding destinations:', error);
    process.exit(1);
  }
};

seedDestinations();

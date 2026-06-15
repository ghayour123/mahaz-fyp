import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, Users, DollarSign, Building, Car, MapPin, Calendar, Download, Filter, ArrowLeft } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { AuthContextType } from '../../App';

interface AnalyticsPageProps {
  authContext: AuthContextType;
}

export function AnalyticsPage({ authContext }: AnalyticsPageProps) {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');
  const { language } = authContext;

  // Mock data - Replace with your backend API
  const revenueData = [
    { month: 'Jan', revenue: 450000, bookings: 145 },
    { month: 'Feb', revenue: 520000, bookings: 168 },
    { month: 'Mar', revenue: 680000, bookings: 215 },
    { month: 'Apr', revenue: 750000, bookings: 242 },
    { month: 'May', revenue: 920000, bookings: 298 },
    { month: 'Jun', revenue: 1100000, bookings: 356 },
    { month: 'Jul', revenue: 1350000, bookings: 425 },
    { month: 'Aug', revenue: 1280000, bookings: 402 },
    { month: 'Sep', revenue: 980000, bookings: 318 },
    { month: 'Oct', revenue: 850000, bookings: 275 },
    { month: 'Nov', revenue: 720000, bookings: 234 },
    { month: 'Dec', revenue: 1450000, bookings: 468 }
  ];

  const destinationData = [
    { name: 'Naran', bookings: 850, revenue: 3200000 },
    { name: 'Hunza', bookings: 720, revenue: 2950000 },
    { name: 'Skardu', bookings: 680, revenue: 2800000 },
    { name: 'Swat', bookings: 540, revenue: 2100000 },
    { name: 'Fairy Meadows', bookings: 420, revenue: 1850000 },
    { name: 'Kaghan', bookings: 380, revenue: 1450000 }
  ];

  const categoryData = [
    { name: 'Hotels', value: 45, color: '#10b981' },
    { name: 'Transport', value: 30, color: '#3b82f6' },
    { name: 'Tour Packages', value: 25, color: '#f59e0b' }
  ];

  const partnerStats = [
    { type: 'Hotel Partners', total: 145, active: 128, pending: 17, revenue: 6500000 },
    { type: 'Transport Partners', total: 89, active: 76, pending: 13, revenue: 4200000 }
  ];

  const userGrowthData = [
    { month: 'Jan', travelers: 1200, partners: 45 },
    { month: 'Feb', travelers: 1450, partners: 52 },
    { month: 'Mar', travelers: 1680, partners: 58 },
    { month: 'Apr', travelers: 1950, partners: 65 },
    { month: 'May', travelers: 2320, partners: 74 },
    { month: 'Jun', travelers: 2780, partners: 82 },
    { month: 'Jul', travelers: 3250, partners: 95 },
    { month: 'Aug', travelers: 3680, partners: 108 },
    { month: 'Sep', travelers: 4020, partners: 118 },
    { month: 'Oct', travelers: 4350, partners: 132 },
    { month: 'Nov', travelers: 4680, partners: 148 },
    { month: 'Dec', travelers: 5120, partners: 164 }
  ];

  const topPerformers = [
    { name: 'Mountain View Hotel', type: 'hotel', bookings: 245, revenue: 1250000, rating: 4.9 },
    { name: 'Hunza Premium Tours', type: 'transport', bookings: 198, revenue: 980000, rating: 4.8 },
    { name: 'Skardu Valley Resort', type: 'hotel', bookings: 187, revenue: 920000, rating: 4.7 },
    { name: 'Northern Express', type: 'transport', bookings: 165, revenue: 780000, rating: 4.8 },
    { name: 'Fairy Meadows Lodge', type: 'hotel', bookings: 142, revenue: 685000, rating: 4.6 }
  ];

  const stats = {
    totalRevenue: 11500000,
    totalBookings: 3546,
    totalUsers: 5284,
    totalPartners: 234,
    avgBookingValue: 3245,
    conversionRate: 12.5
  };

  const handleDownloadReport = () => {
    // TODO: Generate and download report
    alert(language === 'en' ? 'Report download will be available soon' : 'رپورٹ ڈاؤن لوڈ جلد دستیاب ہوگی');
  };

  const t = {
    title: language === 'en' ? 'Analytics & Reports' : 'تجزیات اور رپورٹس',
    subtitle: language === 'en' ? 'Comprehensive insights into platform performance' : 'پلیٹ فارم کی کارکردگی میں جامع بصیرت',
    timeRange: language === 'en' ? 'Time Range' : 'وقت کی حد',
    week: language === 'en' ? 'Week' : 'ہفتہ',
    month: language === 'en' ? 'Month' : 'مہینہ',
    year: language === 'en' ? 'Year' : 'سال',
    downloadReport: language === 'en' ? 'Download Report' : 'رپورٹ ڈاؤن لوڈ کریں',
    backToDashboard: language === 'en' ? 'Back to Dashboard' : 'ڈیش بورڈ پر واپس',
    
    // Stats
    totalRevenue: language === 'en' ? 'Total Revenue' : 'کل آمدنی',
    totalBookings: language === 'en' ? 'Total Bookings' : 'کل بکنگز',
    totalUsers: language === 'en' ? 'Total Users' : 'کل صارفین',
    totalPartners: language === 'en' ? 'Total Partners' : 'کل پارٹنرز',
    avgBookingValue: language === 'en' ? 'Avg. Booking Value' : 'اوسط بکنگ کی قیمت',
    conversionRate: language === 'en' ? 'Conversion Rate' : 'تبدیلی کی شرح',
    
    // Charts
    revenueOverview: language === 'en' ? 'Revenue Overview' : 'آمدنی کا جائزہ',
    bookingTrends: language === 'en' ? 'Booking Trends' : 'بکنگ کے رجحانات',
    popularDestinations: language === 'en' ? 'Popular Destinations' : 'مقبول منزلیں',
    bookingsByCategory: language === 'en' ? 'Bookings by Category' : 'زمرہ کے لحاظ سے بکنگز',
    userGrowth: language === 'en' ? 'User Growth' : 'صارف کی ترقی',
    partnerPerformance: language === 'en' ? 'Partner Performance' : 'پارٹنر کی کارکردگی',
    topPerformers: language === 'en' ? 'Top Performers' : 'اعلی کارکردگی',
    
    // Labels
    revenue: language === 'en' ? 'Revenue' : 'آمدنی',
    bookings: language === 'en' ? 'Bookings' : 'بکنگز',
    travelers: language === 'en' ? 'Travelers' : 'سیاح',
    partners: language === 'en' ? 'Partners' : 'پارٹنرز',
    active: language === 'en' ? 'Active' : 'فعال',
    pending: language === 'en' ? 'Pending' : 'زیر التواء',
    rating: language === 'en' ? 'Rating' : 'درجہ بندی',
    hotel: language === 'en' ? 'Hotel' : 'ہوٹل',
    transport: language === 'en' ? 'Transport' : 'ٹرانسپورٹ'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            {t.backToDashboard}
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl mb-2">{t.title}</h1>
              <p className="text-gray-600">{t.subtitle}</p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <div className="flex gap-2 bg-white rounded-lg border border-gray-200 p-1">
                <button
                  onClick={() => setTimeRange('week')}
                  className={`px-4 py-2 rounded ${
                    timeRange === 'week' ? 'bg-emerald-600 text-white' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {t.week}
                </button>
                <button
                  onClick={() => setTimeRange('month')}
                  className={`px-4 py-2 rounded ${
                    timeRange === 'month' ? 'bg-emerald-600 text-white' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {t.month}
                </button>
                <button
                  onClick={() => setTimeRange('year')}
                  className={`px-4 py-2 rounded ${
                    timeRange === 'year' ? 'bg-emerald-600 text-white' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {t.year}
                </button>
              </div>
              
              <button
                onClick={handleDownloadReport}
                className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors flex items-center gap-2"
              >
                <Download className="w-5 h-5" />
                {t.downloadReport}
              </button>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-emerald-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">{t.totalRevenue}</p>
                <p className="text-xl text-gray-900">PKR {(stats.totalRevenue / 1000000).toFixed(1)}M</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-emerald-600">
              <TrendingUp className="w-4 h-4" />
              <span>+12.5%</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">{t.totalBookings}</p>
                <p className="text-xl text-gray-900">{stats.totalBookings.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-emerald-600">
              <TrendingUp className="w-4 h-4" />
              <span>+8.3%</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">{t.totalUsers}</p>
                <p className="text-xl text-gray-900">{stats.totalUsers.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-emerald-600">
              <TrendingUp className="w-4 h-4" />
              <span>+15.2%</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                <Building className="w-6 h-6 text-orange-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">{t.totalPartners}</p>
                <p className="text-xl text-gray-900">{stats.totalPartners}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-emerald-600">
              <TrendingUp className="w-4 h-4" />
              <span>+6.7%</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-teal-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">{t.avgBookingValue}</p>
                <p className="text-xl text-gray-900">PKR {stats.avgBookingValue.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-emerald-600">
              <TrendingUp className="w-4 h-4" />
              <span>+3.1%</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-pink-600" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-600">{t.conversionRate}</p>
                <p className="text-xl text-gray-900">{stats.conversionRate}%</p>
              </div>
            </div>
            <div className="flex items-center gap-1 text-sm text-emerald-600">
              <TrendingUp className="w-4 h-4" />
              <span>+1.8%</span>
            </div>
          </div>
        </div>

        {/* Revenue & Bookings Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
          <h2 className="text-xl mb-6">{t.revenueOverview}</h2>
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} name={t.revenue} />
              <Line yAxisId="right" type="monotone" dataKey="bookings" stroke="#3b82f6" strokeWidth={2} name={t.bookings} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Popular Destinations */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-xl mb-6">{t.popularDestinations}</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={destinationData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="bookings" fill="#10b981" name={t.bookings} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Bookings by Category */}
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
            <h2 className="text-xl mb-6">{t.bookingsByCategory}</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* User Growth */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
          <h2 className="text-xl mb-6">{t.userGrowth}</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={userGrowthData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="travelers" stroke="#8b5cf6" strokeWidth={2} name={t.travelers} />
              <Line type="monotone" dataKey="partners" stroke="#f59e0b" strokeWidth={2} name={t.partners} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Partner Performance */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-100">
          <h2 className="text-xl mb-6">{t.partnerPerformance}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {partnerStats.map((stat, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center gap-3 mb-4">
                  {stat.type.includes('Hotel') ? (
                    <Building className="w-8 h-8 text-emerald-600" />
                  ) : (
                    <Car className="w-8 h-8 text-blue-600" />
                  )}
                  <h3 className="text-lg">{stat.type}</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total</span>
                    <span className="text-xl text-gray-900">{stat.total}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">{t.active}</span>
                    <span className="text-emerald-600">{stat.active}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">{t.pending}</span>
                    <span className="text-yellow-600">{stat.pending}</span>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                    <span className="text-gray-600">{t.revenue}</span>
                    <span className="text-lg text-gray-900">PKR {(stat.revenue / 1000000).toFixed(1)}M</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performers */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h2 className="text-xl mb-6">{t.topPerformers}</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 text-gray-600">Partner</th>
                  <th className="text-left py-3 px-4 text-gray-600">Type</th>
                  <th className="text-right py-3 px-4 text-gray-600">{t.bookings}</th>
                  <th className="text-right py-3 px-4 text-gray-600">{t.revenue}</th>
                  <th className="text-right py-3 px-4 text-gray-600">{t.rating}</th>
                </tr>
              </thead>
              <tbody>
                {topPerformers.map((performer, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center">
                          {performer.type === 'hotel' ? (
                            <Building className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <Car className="w-5 h-5 text-blue-600" />
                          )}
                        </div>
                        <span className="text-gray-900">{performer.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        performer.type === 'hotel' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'
                      }`}>
                        {performer.type === 'hotel' ? t.hotel : t.transport}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right text-gray-900">{performer.bookings}</td>
                    <td className="py-4 px-4 text-right text-gray-900">PKR {(performer.revenue / 1000).toFixed(0)}K</td>
                    <td className="py-4 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <span className="text-yellow-500">★</span>
                        <span className="text-gray-900">{performer.rating}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

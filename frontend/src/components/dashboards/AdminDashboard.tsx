import { useState } from 'react';
import { Users, Hotel, Car, AlertCircle, CheckCircle, XCircle, TrendingUp, MapPin } from 'lucide-react';
import { AuthContextType } from '../../App';
import { ConfirmDialog } from '../ui/ConfirmDialog';

interface AdminDashboardProps {
  authContext: AuthContextType;
}

export function AdminDashboard({ authContext }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'pending' | 'complaints' | 'analytics'>('pending');
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    type: 'approve' | 'reject' | 'resolve';
    partnerId?: string;
    partnerName?: string;
    complaintId?: string;
  }>({ isOpen: false, type: 'approve' });
  const { language } = authContext;

  const mockPendingPartners = [
    { id: '1', name: 'Mountain Resort Naran', type: 'hotel', email: 'resort@example.com', submitted: '2025-11-25' },
    { id: '2', name: 'Hunza Transport Services', type: 'transport', email: 'transport@example.com', submitted: '2025-11-27' }
  ];

  const mockComplaints = [
    {
      id: '1',
      user: 'Ahmad Khan',
      category: 'safety',
      title: 'Road safety concern',
      location: { lat: 34.9036, lng: 73.6553 },
      status: 'pending',
      submitted: '2025-11-28'
    },
    {
      id: '2',
      user: 'Sara Ahmed',
      category: 'service',
      title: 'Hotel service issue',
      location: { lat: 36.3167, lng: 74.6500 },
      status: 'resolved',
      submitted: '2025-11-26'
    }
  ];

  const t = {
    title: language === 'en' ? 'Admin Dashboard' : 'ایڈمن ڈیش بورڈ',
    overview: language === 'en' ? 'System Overview' : 'سسٹم کا جائزہ',
    totalUsers: language === 'en' ? 'Total Users' : 'کل صارفین',
    hotels: language === 'en' ? 'Partner Hotels' : 'پارٹنر ہوٹل',
    transport: language === 'en' ? 'Transport Partners' : 'ٹرانسپورٹ پارٹنرز',
    destinations: language === 'en' ? 'Destinations' : 'منزلیں',
    pendingApprovals: language === 'en' ? 'Pending Approvals' : 'زیر التواء منظوریاں',
    complaints: language === 'en' ? 'Complaints' : 'شکایات',
    analytics: language === 'en' ? 'Analytics' : 'تجزیات',
    approve: language === 'en' ? 'Approve' : 'منظور کریں',
    reject: language === 'en' ? 'Reject' : 'مسترد کریں',
    view: language === 'en' ? 'View Details' : 'تفصیلات دیکھیں',
    markResolved: language === 'en' ? 'Mark Resolved' : 'حل شدہ نشان زد کریں',
    pending: language === 'en' ? 'Pending' : 'زیر التواء',
    resolved: language === 'en' ? 'Resolved' : 'حل ہو گیا'
  };

  const handleApprove = (id: string, name: string) => {
    setConfirmDialog({
      isOpen: true,
      type: 'approve',
      partnerId: id,
      partnerName: name
    });
  };

  const handleReject = (id: string, name: string) => {
    setConfirmDialog({
      isOpen: true,
      type: 'reject',
      partnerId: id,
      partnerName: name
    });
  };

  const handleResolveComplaint = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      type: 'resolve',
      complaintId: id
    });
  };

  const confirmAction = () => {
    if (confirmDialog.type === 'approve') {
      // TODO: Connect to your backend API
      console.log('Approving partner:', confirmDialog.partnerId);
      alert(language === 'en' ? 'Partner approved successfully!' : 'پارٹنر کامیابی سے منظور ہو گیا!');
    } else if (confirmDialog.type === 'reject') {
      // TODO: Connect to your backend API
      console.log('Rejecting partner:', confirmDialog.partnerId);
      alert(language === 'en' ? 'Partner rejected!' : 'پارٹنر مسترد کر دیا گیا!');
    } else if (confirmDialog.type === 'resolve') {
      // TODO: Connect to your backend API
      console.log('Resolving complaint:', confirmDialog.complaintId);
      alert(language === 'en' ? 'Complaint marked as resolved!' : 'شکایت حل شدہ نشان زد ہو گئی!');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl mb-8">{t.title}</h1>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{t.totalUsers}</p>
                <p className="text-3xl">1,247</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{t.hotels}</p>
                <p className="text-3xl">156</p>
              </div>
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Hotel className="w-6 h-6 text-emerald-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{t.transport}</p>
                <p className="text-3xl">82</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Car className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm mb-1">{t.destinations}</p>
                <p className="text-3xl">12</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <MapPin className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="border-b border-gray-200">
            <div className="flex">
              <button
                onClick={() => setActiveTab('pending')}
                className={`px-6 py-4 ${
                  activeTab === 'pending'
                    ? 'border-b-2 border-emerald-600 text-emerald-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.pendingApprovals} ({mockPendingPartners.length})
              </button>
              <button
                onClick={() => setActiveTab('complaints')}
                className={`px-6 py-4 ${
                  activeTab === 'complaints'
                    ? 'border-b-2 border-emerald-600 text-emerald-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.complaints} ({mockComplaints.filter(c => c.status === 'pending').length})
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-6 py-4 ${
                  activeTab === 'analytics'
                    ? 'border-b-2 border-emerald-600 text-emerald-600'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {t.analytics}
              </button>
            </div>
          </div>

          <div className="p-6">
            {/* Pending Approvals Tab */}
            {activeTab === 'pending' && (
              <div className="space-y-4">
                {mockPendingPartners.map(partner => (
                  <div key={partner.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg">{partner.name}</h3>
                          <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                            {partner.type}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">{partner.email}</p>
                        <p className="text-sm text-gray-500">Submitted: {partner.submitted}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(partner.id, partner.name)}
                          className="flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                        >
                          <CheckCircle className="w-4 h-4" />
                          {t.approve}
                        </button>
                        <button
                          onClick={() => handleReject(partner.id, partner.name)}
                          className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                        >
                          <XCircle className="w-4 h-4" />
                          {t.reject}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Complaints Tab */}
            {activeTab === 'complaints' && (
              <div className="space-y-4">
                {mockComplaints.map(complaint => (
                  <div key={complaint.id} className="border border-gray-200 rounded-lg p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg">{complaint.title}</h3>
                          <span className={`px-2 py-1 text-xs rounded-full ${
                            complaint.status === 'pending'
                              ? 'bg-yellow-100 text-yellow-700'
                              : 'bg-emerald-100 text-emerald-700'
                          }`}>
                            {complaint.status === 'pending' ? t.pending : t.resolved}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 mb-1">User: {complaint.user}</p>
                        <p className="text-sm text-gray-600 mb-1">Category: {complaint.category}</p>
                        <p className="text-sm text-gray-500">
                          Location: {complaint.location.lat.toFixed(4)}, {complaint.location.lng.toFixed(4)}
                        </p>
                        <p className="text-sm text-gray-500">Submitted: {complaint.submitted}</p>
                      </div>
                      <div className="flex gap-2">
                        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
                          {t.view}
                        </button>
                        {complaint.status === 'pending' && (
                          <button
                            onClick={() => handleResolveComplaint(complaint.id)}
                            className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
                          >
                            {t.markResolved}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Analytics Tab */}
            {activeTab === 'analytics' && (
              <div className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="border border-gray-200 rounded-lg p-6">
                    <h3 className="mb-4 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-emerald-600" />
                      Bookings This Month
                    </h3>
                    <p className="text-4xl mb-2">342</p>
                    <p className="text-sm text-emerald-600">+12% from last month</p>
                  </div>

                  <div className="border border-gray-200 rounded-lg p-6">
                    <h3 className="mb-4 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-blue-600" />
                      Revenue This Month
                    </h3>
                    <p className="text-4xl mb-2">PKR 2.8M</p>
                    <p className="text-sm text-blue-600">+18% from last month</p>
                  </div>
                </div>

                <div className="border border-gray-200 rounded-lg p-6">
                  <h3 className="mb-4">Top Destinations</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span>Naran Valley</span>
                      <div className="flex items-center gap-3">
                        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-600" style={{ width: '85%' }}></div>
                        </div>
                        <span className="text-sm text-gray-600">85%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Hunza Valley</span>
                      <div className="flex items-center gap-3">
                        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-600" style={{ width: '72%' }}></div>
                        </div>
                        <span className="text-sm text-gray-600">72%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>Skardu</span>
                      <div className="flex items-center gap-3">
                        <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-emerald-600" style={{ width: '68%' }}></div>
                        </div>
                        <span className="text-sm text-gray-600">68%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Confirm Dialog */}
        <ConfirmDialog
          isOpen={confirmDialog.isOpen}
          onClose={() => setConfirmDialog({ ...confirmDialog, isOpen: false })}
          onConfirm={() => {
            confirmAction();
            setConfirmDialog({ ...confirmDialog, isOpen: false });
          }}
          title={
            confirmDialog.type === 'approve'
              ? (language === 'en' ? 'Approve Partner?' : 'پارٹنر منظور کریں؟')
              : confirmDialog.type === 'reject'
              ? (language === 'en' ? 'Reject Partner?' : 'پارٹنر مسترد کریں؟')
              : (language === 'en' ? 'Resolve Complaint?' : 'شکایت حل کریں؟')
          }
          message={
            confirmDialog.type === 'approve'
              ? (language === 'en' 
                  ? `Are you sure you want to approve ${confirmDialog.partnerName}?` 
                  : `کیا آپ واقعی ${confirmDialog.partnerName} کو منظور کرنا چاہتے ہیں؟`)
              : confirmDialog.type === 'reject'
              ? (language === 'en' 
                  ? `Are you sure you want to reject ${confirmDialog.partnerName}?` 
                  : `کیا آپ واقعی ${confirmDialog.partnerName} کو مسترد کرنا چاہتے ہیں؟`)
              : (language === 'en' 
                  ? 'Are you sure you want to mark this complaint as resolved?' 
                  : 'کیا آپ واقعی اس شکایت کو حل شدہ نشان زد کرنا چاہتے ہیں؟')
          }
          type={confirmDialog.type === 'approve' ? 'success' : confirmDialog.type === 'reject' ? 'danger' : 'info'}
          confirmText={
            confirmDialog.type === 'approve'
              ? (language === 'en' ? 'Approve' : 'منظور کریں')
              : confirmDialog.type === 'reject'
              ? (language === 'en' ? 'Reject' : 'مسترد کریں')
              : (language === 'en' ? 'Mark Resolved' : 'حل شدہ نشان زد کریں')
          }
          cancelText={language === 'en' ? 'Cancel' : 'منسوخ کریں'}
        />
      </div>
    </div>
  );
}
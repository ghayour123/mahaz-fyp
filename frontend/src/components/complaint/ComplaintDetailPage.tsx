import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { MapPin, Calendar, User, Mail, Phone, MessageSquare, CheckCircle, Clock, XCircle, ArrowLeft, Send, Image as ImageIcon } from 'lucide-react';
import { AuthContextType } from '../../App';

interface ComplaintDetailPageProps {
  authContext: AuthContextType;
}

export function ComplaintDetailPage({ authContext }: ComplaintDetailPageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [complaint, setComplaint] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [response, setResponse] = useState('');
  const [updating, setUpdating] = useState(false);
  const { language, user } = authContext;

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    fetchComplaintDetails();
  }, [id]);

  const fetchComplaintDetails = async () => {
    try {
      // TODO: Connect to your backend API
      // const response = await fetch(`/api/complaints/${id}`);
      // const data = await response.json();
      // setComplaint(data);

      // Mock data
      await new Promise(resolve => setTimeout(resolve, 1000));
      setComplaint({
        id: id,
        title: 'Poor Hotel Hygiene Standards',
        description: 'The hotel room was not properly cleaned. There were stains on the bedsheets and the bathroom had not been sanitized. This is unacceptable for the price we paid.',
        category: 'accommodation',
        status: 'pending',
        priority: 'high',
        createdAt: '2025-12-01T10:30:00Z',
        updatedAt: '2025-12-01T10:30:00Z',
        
        // User details
        userId: 'user123',
        userName: 'Ahmed Hassan',
        userEmail: 'ahmed.hassan@example.com',
        userPhone: '+92 300 1234567',
        
        // Location
        location: {
          destination: 'Naran',
          propertyName: 'Mountain View Hotel',
          lat: 34.9020,
          lng: 73.6518
        },
        
        // Booking reference
        bookingId: 'BK123456',
        bookingDate: '2025-11-28',
        
        // Media
        images: [
          'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800',
          'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800'
        ],
        
        // Admin response
        responses: [
          {
            id: '1',
            adminId: 'admin1',
            adminName: 'Support Team',
            message: 'Thank you for reporting this issue. We have contacted the property management and they are investigating the matter.',
            timestamp: '2025-12-01T14:20:00Z'
          }
        ],
        
        // Resolution
        resolution: null,
        resolvedAt: null,
        resolvedBy: null
      });
    } catch (error) {
      console.error('Error fetching complaint:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (newStatus: string) => {
    setUpdating(true);
    try {
      // TODO: Connect to your backend API
      // await fetch(`/api/complaints/${id}/status`, {
      //   method: 'PATCH',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ status: newStatus })
      // });

      await new Promise(resolve => setTimeout(resolve, 1000));
      setComplaint({ ...complaint, status: newStatus });
      alert(language === 'en' ? 'Status updated successfully' : 'حالت کامیابی سے اپ ڈیٹ ہو گئی');
    } catch (error) {
      console.error('Error updating status:', error);
    } finally {
      setUpdating(false);
    }
  };

  const handleAddResponse = async () => {
    if (!response.trim()) return;

    setUpdating(true);
    try {
      // TODO: Connect to your backend API
      // await fetch(`/api/complaints/${id}/responses`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ message: response })
      // });

      await new Promise(resolve => setTimeout(resolve, 1000));
      const newResponse = {
        id: Date.now().toString(),
        adminId: user?.id || 'admin1',
        adminName: user?.name || 'Admin',
        message: response,
        timestamp: new Date().toISOString()
      };
      
      setComplaint({
        ...complaint,
        responses: [...complaint.responses, newResponse]
      });
      setResponse('');
      alert(language === 'en' ? 'Response added successfully' : 'جواب کامیابی سے شامل ہو گیا');
    } catch (error) {
      console.error('Error adding response:', error);
    } finally {
      setUpdating(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-700';
      case 'in_progress':
        return 'bg-blue-100 text-blue-700';
      case 'resolved':
        return 'bg-emerald-100 text-emerald-700';
      case 'rejected':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-gray-600';
      default:
        return 'text-gray-600';
    }
  };

  const t = {
    complaintDetails: language === 'en' ? 'Complaint Details' : 'شکایت کی تفصیلات',
    backToComplaints: language === 'en' ? 'Back to Complaints' : 'شکایات پر واپس',
    status: language === 'en' ? 'Status' : 'حالت',
    priority: language === 'en' ? 'Priority' : 'ترجیح',
    category: language === 'en' ? 'Category' : 'زمرہ',
    submittedOn: language === 'en' ? 'Submitted On' : 'جمع کرایا گیا',
    bookingReference: language === 'en' ? 'Booking Reference' : 'بکنگ کا حوالہ',
    location: language === 'en' ? 'Location' : 'مقام',
    complaintDescription: language === 'en' ? 'Complaint Description' : 'شکایت کی تفصیل',
    userInformation: language === 'en' ? 'User Information' : 'صارف کی معلومات',
    attachedImages: language === 'en' ? 'Attached Images' : 'منسلک تصاویر',
    responses: language === 'en' ? 'Responses' : 'جوابات',
    noResponses: language === 'en' ? 'No responses yet' : 'ابھی تک کوئی جواب نہیں',
    addResponse: language === 'en' ? 'Add Response' : 'جواب شامل کریں',
    writeResponse: language === 'en' ? 'Write your response...' : 'اپنا جواب لکھیں...',
    send: language === 'en' ? 'Send' : 'بھیجیں',
    updateStatus: language === 'en' ? 'Update Status' : 'حالت اپ ڈیٹ کریں',
    pending: language === 'en' ? 'Pending' : 'زیر التواء',
    inProgress: language === 'en' ? 'In Progress' : 'جاری ہے',
    resolved: language === 'en' ? 'Resolved' : 'حل ہو گیا',
    rejected: language === 'en' ? 'Rejected' : 'مسترد',
    high: language === 'en' ? 'High' : 'زیادہ',
    medium: language === 'en' ? 'Medium' : 'درمیانہ',
    low: language === 'en' ? 'Low' : 'کم',
    accommodation: language === 'en' ? 'Accommodation' : 'رہائش',
    transport: language === 'en' ? 'Transport' : 'ٹرانسپورٹ',
    service: language === 'en' ? 'Service' : 'سروس',
    viewOnMap: language === 'en' ? 'View on Map' : 'نقشے پر دیکھیں'
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
      </div>
    );
  }

  if (!complaint) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl mb-4">Complaint not found</h2>
          <Link to="/dashboard" className="text-emerald-600 hover:underline">
            {t.backToComplaints}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="mb-6">
          <Link
            to="/dashboard"
            className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-4"
          >
            <ArrowLeft className="w-5 h-5" />
            {t.backToComplaints}
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <h1 className="text-3xl mb-2">{t.complaintDetails}</h1>
              <p className="text-gray-600">ID: #{complaint.id}</p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <span className={`px-4 py-2 rounded-lg ${getStatusColor(complaint.status)}`}>
                {complaint.status === 'pending' ? t.pending :
                 complaint.status === 'in_progress' ? t.inProgress :
                 complaint.status === 'resolved' ? t.resolved :
                 t.rejected}
              </span>
              <span className={`px-4 py-2 border-2 rounded-lg ${getPriorityColor(complaint.priority)} border-current`}>
                {complaint.priority === 'high' ? t.high :
                 complaint.priority === 'medium' ? t.medium :
                 t.low} {t.priority}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Complaint Info */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-sm text-gray-500 mb-1">{t.category}</p>
                  <p className="text-gray-900 capitalize">{complaint.category}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 mb-1">{t.submittedOn}</p>
                  <p className="text-gray-900">
                    {new Date(complaint.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
                {complaint.bookingId && (
                  <div>
                    <p className="text-sm text-gray-500 mb-1">{t.bookingReference}</p>
                    <p className="text-emerald-600 hover:underline cursor-pointer">{complaint.bookingId}</p>
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h2 className="text-xl mb-3">{complaint.title}</h2>
                <p className="text-gray-700 leading-relaxed">{complaint.description}</p>
              </div>
            </div>

            {/* Location */}
            {complaint.location && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="flex items-center gap-2 mb-4">
                  <MapPin className="w-5 h-5 text-emerald-600" />
                  {t.location}
                </h3>
                <div className="space-y-2">
                  <p className="text-gray-900">{complaint.location.propertyName}</p>
                  <p className="text-gray-600">{complaint.location.destination}</p>
                  <p className="text-sm text-gray-500">
                    GPS: {complaint.location.lat}, {complaint.location.lng}
                  </p>
                  <button className="mt-3 px-4 py-2 border border-emerald-600 text-emerald-600 rounded-lg hover:bg-emerald-50 transition-colors flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    {t.viewOnMap}
                  </button>
                </div>
              </div>
            )}

            {/* Attached Images */}
            {complaint.images && complaint.images.length > 0 && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="flex items-center gap-2 mb-4">
                  <ImageIcon className="w-5 h-5 text-emerald-600" />
                  {t.attachedImages}
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {complaint.images.map((image: string, index: number) => (
                    <img
                      key={index}
                      src={image}
                      alt={`Evidence ${index + 1}`}
                      className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-90 transition-opacity"
                      onClick={() => window.open(image, '_blank')}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Responses */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="flex items-center gap-2 mb-4">
                <MessageSquare className="w-5 h-5 text-emerald-600" />
                {t.responses}
              </h3>
              
              {complaint.responses && complaint.responses.length > 0 ? (
                <div className="space-y-4 mb-6">
                  {complaint.responses.map((resp: any) => (
                    <div key={resp.id} className="bg-gray-50 rounded-lg p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-gray-900">{resp.adminName}</p>
                          <p className="text-sm text-gray-500">
                            {new Date(resp.timestamp).toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'short',
                              day: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit'
                            })}
                          </p>
                        </div>
                      </div>
                      <p className="text-gray-700">{resp.message}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 mb-6">{t.noResponses}</p>
              )}

              {/* Add Response (Admin only) */}
              {isAdmin && (
                <div>
                  <label className="block text-gray-700 mb-2">{t.addResponse}</label>
                  <div className="flex gap-3">
                    <textarea
                      value={response}
                      onChange={(e) => setResponse(e.target.value)}
                      rows={3}
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                      placeholder={t.writeResponse}
                    />
                    <button
                      onClick={handleAddResponse}
                      disabled={!response.trim() || updating}
                      className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                    >
                      <Send className="w-5 h-5" />
                      {t.send}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* User Information */}
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <h3 className="mb-4">{t.userInformation}</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <User className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Name</p>
                    <p className="text-gray-900">{complaint.userName}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <p className="text-gray-900">{complaint.userEmail}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gray-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="text-gray-900">{complaint.userPhone}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Admin Actions */}
            {isAdmin && (
              <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
                <h3 className="mb-4">{t.updateStatus}</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => handleStatusUpdate('pending')}
                    disabled={updating || complaint.status === 'pending'}
                    className={`w-full px-4 py-3 rounded-lg border-2 transition-colors flex items-center justify-center gap-2 ${
                      complaint.status === 'pending'
                        ? 'border-yellow-600 bg-yellow-50 text-yellow-700'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    } disabled:opacity-50`}
                  >
                    <Clock className="w-5 h-5" />
                    {t.pending}
                  </button>
                  <button
                    onClick={() => handleStatusUpdate('in_progress')}
                    disabled={updating || complaint.status === 'in_progress'}
                    className={`w-full px-4 py-3 rounded-lg border-2 transition-colors flex items-center justify-center gap-2 ${
                      complaint.status === 'in_progress'
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    } disabled:opacity-50`}
                  >
                    <Clock className="w-5 h-5" />
                    {t.inProgress}
                  </button>
                  <button
                    onClick={() => handleStatusUpdate('resolved')}
                    disabled={updating || complaint.status === 'resolved'}
                    className={`w-full px-4 py-3 rounded-lg border-2 transition-colors flex items-center justify-center gap-2 ${
                      complaint.status === 'resolved'
                        ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    } disabled:opacity-50`}
                  >
                    <CheckCircle className="w-5 h-5" />
                    {t.resolved}
                  </button>
                  <button
                    onClick={() => handleStatusUpdate('rejected')}
                    disabled={updating || complaint.status === 'rejected'}
                    className={`w-full px-4 py-3 rounded-lg border-2 transition-colors flex items-center justify-center gap-2 ${
                      complaint.status === 'rejected'
                        ? 'border-red-600 bg-red-50 text-red-700'
                        : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                    } disabled:opacity-50`}
                  >
                    <XCircle className="w-5 h-5" />
                    {t.rejected}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

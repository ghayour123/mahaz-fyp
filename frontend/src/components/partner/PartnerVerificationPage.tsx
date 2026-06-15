import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, Building, MapPin, Phone, Mail, CheckCircle, AlertCircle, X, Loader2 } from 'lucide-react';
import { AuthContextType } from '../../App';

interface PartnerVerificationPageProps {
  authContext: AuthContextType;
}

export function PartnerVerificationPage({ authContext }: PartnerVerificationPageProps) {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { language, user } = authContext;

  const [formData, setFormData] = useState({
    // Business Information
    businessName: '',
    businessType: user?.role === 'hotel_partner' ? 'hotel' : 'transport',
    registrationNumber: '',
    taxNumber: '',
    
    // Contact Information
    contactPerson: user?.name || '',
    email: user?.email || '',
    phone: '',
    alternatePhone: '',
    
    // Address Information
    address: '',
    city: '',
    province: '',
    postalCode: '',
    
    // Additional Details
    yearsInBusiness: '',
    website: '',
    description: '',
    
    // Documents
    cnicFront: null as File | null,
    cnicBack: null as File | null,
    businessLicense: null as File | null,
    taxCertificate: null as File | null,
    propertyImages: [] as File[]
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, fieldName: string) => {
    const files = e.target.files;
    if (!files) return;

    if (fieldName === 'propertyImages') {
      setFormData(prev => ({ ...prev, [fieldName]: Array.from(files) }));
    } else {
      setFormData(prev => ({ ...prev, [fieldName]: files[0] }));
    }
    
    if (errors[fieldName]) {
      setErrors(prev => ({ ...prev, [fieldName]: '' }));
    }
  };

  const removeFile = (fieldName: string, index?: number) => {
    if (fieldName === 'propertyImages' && index !== undefined) {
      setFormData(prev => ({
        ...prev,
        propertyImages: prev.propertyImages.filter((_, i) => i !== index)
      }));
    } else {
      setFormData(prev => ({ ...prev, [fieldName]: null }));
    }
  };

  const validateStep = (stepNumber: number): boolean => {
    const newErrors: Record<string, string> = {};

    if (stepNumber === 1) {
      if (!formData.businessName) newErrors.businessName = 'Required';
      if (!formData.registrationNumber) newErrors.registrationNumber = 'Required';
      if (!formData.phone) newErrors.phone = 'Required';
      if (!formData.email) newErrors.email = 'Required';
    } else if (stepNumber === 2) {
      if (!formData.address) newErrors.address = 'Required';
      if (!formData.city) newErrors.city = 'Required';
      if (!formData.province) newErrors.province = 'Required';
    } else if (stepNumber === 3) {
      if (!formData.cnicFront) newErrors.cnicFront = 'Required';
      if (!formData.cnicBack) newErrors.cnicBack = 'Required';
      if (!formData.businessLicense) newErrors.businessLicense = 'Required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(step)) {
      setStep(step + 1);
      window.scrollTo(0, 0);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
    window.scrollTo(0, 0);
  };

  const handleSubmit = async () => {
    if (!validateStep(step)) return;

    setLoading(true);
    try {
      // TODO: Connect to your backend API
      // const formDataToSend = new FormData();
      // Object.entries(formData).forEach(([key, value]) => {
      //   if (value instanceof File) {
      //     formDataToSend.append(key, value);
      //   } else if (Array.isArray(value)) {
      //     value.forEach(file => formDataToSend.append(key, file));
      //   } else {
      //     formDataToSend.append(key, value);
      //   }
      // });
      // await fetch('/api/partner/verification', {
      //   method: 'POST',
      //   body: formDataToSend
      // });

      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitted(true);
    } catch (error) {
      console.error('Submission error:', error);
      alert('Error submitting verification. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const t = {
    title: language === 'en' ? 'Partner Verification' : 'پارٹنر کی تصدیق',
    subtitle: language === 'en' 
      ? 'Complete your verification to start listing your services'
      : 'اپنی خدمات کی فہرست شروع کرنے کے لیے اپنی تصدیق مکمل کریں',
    step: language === 'en' ? 'Step' : 'قدم',
    of: language === 'en' ? 'of' : 'کا',
    
    // Step titles
    step1Title: language === 'en' ? 'Business Information' : 'کاروبار کی معلومات',
    step2Title: language === 'en' ? 'Address Details' : 'پتے کی تفصیلات',
    step3Title: language === 'en' ? 'Document Upload' : 'دستاویز اپ لوڈ',
    step4Title: language === 'en' ? 'Review & Submit' : 'جائزہ اور جمع کرائیں',
    
    // Form fields
    businessName: language === 'en' ? 'Business Name' : 'کاروبار کا نام',
    businessType: language === 'en' ? 'Business Type' : 'کاروبار کی قسم',
    hotel: language === 'en' ? 'Hotel/Accommodation' : 'ہوٹل/رہائش',
    transport: language === 'en' ? 'Transport Service' : 'ٹرانسپورٹ سروس',
    registrationNumber: language === 'en' ? 'Business Registration Number' : 'کاروبار کا رجسٹریشن نمبر',
    taxNumber: language === 'en' ? 'Tax Number (NTN)' : 'ٹیکس نمبر (NTN)',
    contactPerson: language === 'en' ? 'Contact Person Name' : 'رابطہ شخص کا نام',
    email: language === 'en' ? 'Email Address' : 'ای میل ایڈریس',
    phone: language === 'en' ? 'Phone Number' : 'فون نمبر',
    alternatePhone: language === 'en' ? 'Alternate Phone' : 'متبادل فون',
    address: language === 'en' ? 'Business Address' : 'کاروبار کا پتہ',
    city: language === 'en' ? 'City' : 'شہر',
    province: language === 'en' ? 'Province' : 'صوبہ',
    postalCode: language === 'en' ? 'Postal Code' : 'پوسٹل کوڈ',
    yearsInBusiness: language === 'en' ? 'Years in Business' : 'کاروبار میں سال',
    website: language === 'en' ? 'Website (Optional)' : 'ویب سائٹ (اختیاری)',
    description: language === 'en' ? 'Business Description' : 'کاروبار کی تفصیل',
    
    // Documents
    cnicFront: language === 'en' ? 'CNIC/Passport Front' : 'شناختی کارڈ/پاسپورٹ سامنے',
    cnicBack: language === 'en' ? 'CNIC/Passport Back' : 'شناختی کارڈ/پاسپورٹ پیچھے',
    businessLicense: language === 'en' ? 'Business License' : 'کاروبار کا لائسنس',
    taxCertificate: language === 'en' ? 'Tax Certificate (Optional)' : 'ٹیکس سرٹیفکیٹ (اختیاری)',
    propertyImages: language === 'en' ? 'Property/Vehicle Images' : 'جائیداد/گاڑی کی تصاویر',
    uploadImages: language === 'en' ? 'Upload up to 10 images' : '10 تصاویر تک اپ لوڈ کریں',
    
    // Buttons
    next: language === 'en' ? 'Next' : 'اگلا',
    back: language === 'en' ? 'Back' : 'واپس',
    submit: language === 'en' ? 'Submit for Review' : 'جائزے کے لیے جمع کرائیں',
    remove: language === 'en' ? 'Remove' : 'ہٹائیں',
    
    // Success
    success: language === 'en' ? 'Verification Submitted!' : 'تصدیق جمع کرا دی گئی!',
    successMsg: language === 'en'
      ? 'Your verification documents have been submitted. Our team will review and approve your account within 24-48 hours. You will receive an email notification once approved.'
      : 'آپ کی تصدیقی دستاویزات جمع کرا دی گئی ہیں۔ ہماریٹیم 24-48 گھنٹوں میں آپ کے اکاؤنٹ کا جائزہ لے گی اور منظور کرے گی۔ منظور ہونے پر آپ کو ای میل کی اطلاع موصول ہوگی۔',
    goToDashboard: language === 'en' ? 'Go to Dashboard' : 'ڈیش بورڈ پر جائیں',
    
    // Provinces
    punjab: language === 'en' ? 'Punjab' : 'پنجاب',
    sindh: language === 'en' ? 'Sindh' : 'سندھ',
    kpk: language === 'en' ? 'Khyber Pakhtunkhwa' : 'خیبر پختونخوا',
    balochistan: language === 'en' ? 'Balochistan' : 'بلوچستان',
    gb: language === 'en' ? 'Gilgit-Baltistan' : 'گلگت بلتستان',
    azadKashmir: language === 'en' ? 'Azad Kashmir' : 'آزاد کشمیر',
    
    optional: language === 'en' ? 'Optional' : 'اختیاری',
    required: language === 'en' ? 'Required' : 'ضروری'
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-blue-50 flex items-center justify-center px-4 py-12">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-12 h-12 text-emerald-600" />
          </div>
          <h1 className="text-3xl mb-4 text-emerald-600">{t.success}</h1>
          <p className="text-gray-600 mb-8">{t.successMsg}</p>
          <button
            onClick={() => navigate('/dashboard')}
            className="w-full py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
          >
            {t.goToDashboard}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl mb-2">{t.title}</h1>
          <p className="text-gray-600">{t.subtitle}</p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex-1 flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  s <= step ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-500'
                }`}>
                  {s < step ? <CheckCircle className="w-5 h-5" /> : s}
                </div>
                {s < 4 && (
                  <div className={`flex-1 h-1 mx-2 ${s < step ? 'bg-emerald-600' : 'bg-gray-200'}`} />
                )}
              </div>
            ))}
          </div>
          <p className="text-center text-gray-600">
            {t.step} {step} {t.of} 4: {
              step === 1 ? t.step1Title :
              step === 2 ? t.step2Title :
              step === 3 ? t.step3Title :
              t.step4Title
            }
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          {/* Step 1: Business Information */}
          {step === 1 && (
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.businessName} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleInputChange}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                    errors.businessName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="e.g., Mountain View Hotel"
                />
                {errors.businessName && <p className="text-red-500 text-sm mt-1">{errors.businessName}</p>}
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  {t.businessType}
                </label>
                <select
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option value="hotel">{t.hotel}</option>
                  <option value="transport">{t.transport}</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">
                    {t.registrationNumber} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="registrationNumber"
                    value={formData.registrationNumber}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                      errors.registrationNumber ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.registrationNumber && <p className="text-red-500 text-sm mt-1">{errors.registrationNumber}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    {t.taxNumber}
                  </label>
                  <input
                    type="text"
                    name="taxNumber"
                    value={formData.taxNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  {t.contactPerson} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="contactPerson"
                  value={formData.contactPerson}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">
                    {t.email} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                      errors.email ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    {t.phone} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                      errors.phone ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="+92 300 1234567"
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  {t.alternatePhone}
                </label>
                <input
                  type="tel"
                  name="alternatePhone"
                  value={formData.alternatePhone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="+92 300 7654321"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  {t.yearsInBusiness}
                </label>
                <input
                  type="number"
                  name="yearsInBusiness"
                  value={formData.yearsInBusiness}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  min="0"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  {t.website}
                </label>
                <input
                  type="url"
                  name="website"
                  value={formData.website}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="https://"
                />
              </div>
            </div>
          )}

          {/* Step 2: Address Details */}
          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.address} <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  rows={3}
                  className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                    errors.address ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="Street address, building number, etc."
                />
                {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-700 mb-2">
                    {t.city} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                      errors.city ? 'border-red-500' : 'border-gray-300'
                    }`}
                  />
                  {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city}</p>}
                </div>

                <div>
                  <label className="block text-gray-700 mb-2">
                    {t.province} <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="province"
                    value={formData.province}
                    onChange={handleInputChange}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 ${
                      errors.province ? 'border-red-500' : 'border-gray-300'
                    }`}
                  >
                    <option value="">Select Province</option>
                    <option value="punjab">{t.punjab}</option>
                    <option value="sindh">{t.sindh}</option>
                    <option value="kpk">{t.kpk}</option>
                    <option value="balochistan">{t.balochistan}</option>
                    <option value="gb">{t.gb}</option>
                    <option value="azad-kashmir">{t.azadKashmir}</option>
                  </select>
                  {errors.province && <p className="text-red-500 text-sm mt-1">{errors.province}</p>}
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  {t.postalCode}
                </label>
                <input
                  type="text"
                  name="postalCode"
                  value={formData.postalCode}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">
                  {t.description}
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={5}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  placeholder="Describe your business, services, facilities, etc."
                />
              </div>
            </div>
          )}

          {/* Step 3: Document Upload */}
          {step === 3 && (
            <div className="space-y-6">
              {/* CNIC Front */}
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.cnicFront} <span className="text-red-500">*</span>
                </label>
                <div className={`border-2 border-dashed rounded-lg p-6 text-center ${
                  errors.cnicFront ? 'border-red-500' : 'border-gray-300'
                }`}>
                  {formData.cnicFront ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="w-8 h-8 text-emerald-600" />
                        <span className="text-gray-700">{formData.cnicFront.name}</span>
                      </div>
                      <button
                        onClick={() => removeFile('cnicFront')}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">Click to upload</p>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileUpload(e, 'cnicFront')}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
                {errors.cnicFront && <p className="text-red-500 text-sm mt-1">{errors.cnicFront}</p>}
              </div>

              {/* CNIC Back */}
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.cnicBack} <span className="text-red-500">*</span>
                </label>
                <div className={`border-2 border-dashed rounded-lg p-6 text-center ${
                  errors.cnicBack ? 'border-red-500' : 'border-gray-300'
                }`}>
                  {formData.cnicBack ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="w-8 h-8 text-emerald-600" />
                        <span className="text-gray-700">{formData.cnicBack.name}</span>
                      </div>
                      <button
                        onClick={() => removeFile('cnicBack')}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">Click to upload</p>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileUpload(e, 'cnicBack')}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
                {errors.cnicBack && <p className="text-red-500 text-sm mt-1">{errors.cnicBack}</p>}
              </div>

              {/* Business License */}
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.businessLicense} <span className="text-red-500">*</span>
                </label>
                <div className={`border-2 border-dashed rounded-lg p-6 text-center ${
                  errors.businessLicense ? 'border-red-500' : 'border-gray-300'
                }`}>
                  {formData.businessLicense ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="w-8 h-8 text-emerald-600" />
                        <span className="text-gray-700">{formData.businessLicense.name}</span>
                      </div>
                      <button
                        onClick={() => removeFile('businessLicense')}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">Click to upload</p>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileUpload(e, 'businessLicense')}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
                {errors.businessLicense && <p className="text-red-500 text-sm mt-1">{errors.businessLicense}</p>}
              </div>

              {/* Tax Certificate */}
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.taxCertificate}
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  {formData.taxCertificate ? (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <FileText className="w-8 h-8 text-emerald-600" />
                        <span className="text-gray-700">{formData.taxCertificate.name}</span>
                      </div>
                      <button
                        onClick={() => removeFile('taxCertificate')}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">Click to upload</p>
                      <input
                        type="file"
                        accept="image/*,.pdf"
                        onChange={(e) => handleFileUpload(e, 'taxCertificate')}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              {/* Property Images */}
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.propertyImages}
                </label>
                <p className="text-sm text-gray-500 mb-2">{t.uploadImages}</p>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <label className="cursor-pointer">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-gray-600">Click to upload multiple images</p>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => handleFileUpload(e, 'propertyImages')}
                      className="hidden"
                    />
                  </label>
                </div>
                {formData.propertyImages.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-4">
                    {formData.propertyImages.map((file, index) => (
                      <div key={index} className="relative border rounded-lg p-2">
                        <div className="flex items-center gap-2">
                          <FileText className="w-6 h-6 text-emerald-600" />
                          <span className="text-sm text-gray-700 truncate flex-1">{file.name}</span>
                        </div>
                        <button
                          onClick={() => removeFile('propertyImages', index)}
                          className="absolute top-1 right-1 text-red-500 hover:text-red-700"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-6 h-6 text-emerald-600 mt-0.5" />
                  <div>
                    <h3 className="text-emerald-900 mb-2">Review Your Information</h3>
                    <p className="text-emerald-700 text-sm">
                      {language === 'en'
                        ? 'Please review all information before submitting. Our team will verify your documents and approve your account within 24-48 hours.'
                        : 'براہ کرم جمع کرانے سے پہلے تمام معلومات کا جائزہ لیں۔ ہماری ٹیم آپ کی دستاویزات کی تصدیق کرے گی اور 24-48 گھنٹوں میں آپ کے اکاؤنٹ کو منظور کرے گی۔'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Business Info Summary */}
              <div>
                <h3 className="mb-4">{t.step1Title}</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                  <p><span className="text-gray-600">Business Name:</span> <span className="text-gray-900">{formData.businessName}</span></p>
                  <p><span className="text-gray-600">Registration Number:</span> <span className="text-gray-900">{formData.registrationNumber}</span></p>
                  <p><span className="text-gray-600">Contact:</span> <span className="text-gray-900">{formData.phone}</span></p>
                  <p><span className="text-gray-600">Email:</span> <span className="text-gray-900">{formData.email}</span></p>
                </div>
              </div>

              {/* Address Summary */}
              <div>
                <h3 className="mb-4">{t.step2Title}</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                  <p><span className="text-gray-600">Address:</span> <span className="text-gray-900">{formData.address}</span></p>
                  <p><span className="text-gray-600">City/Province:</span> <span className="text-gray-900">{formData.city}, {formData.province}</span></p>
                </div>
              </div>

              {/* Documents Summary */}
              <div>
                <h3 className="mb-4">{t.step3Title}</h3>
                <div className="bg-gray-50 rounded-lg p-4 space-y-2 text-sm">
                  <p className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>CNIC/Passport: Uploaded</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-600" />
                    <span>Business License: Uploaded</span>
                  </p>
                  {formData.taxCertificate && (
                    <p className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <span>Tax Certificate: Uploaded</span>
                    </p>
                  )}
                  {formData.propertyImages.length > 0 && (
                    <p className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <span>Property Images: {formData.propertyImages.length} uploaded</span>
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8">
            {step > 1 && (
              <button
                onClick={handleBack}
                className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {t.back}
              </button>
            )}
            {step < 4 ? (
              <button
                onClick={handleNext}
                className="flex-1 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
              >
                {t.next}
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={loading}
                className="flex-1 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    {language === 'en' ? 'Submitting...' : 'جمع کرایا جا رہا ہے...'}
                  </>
                ) : (
                  t.submit
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

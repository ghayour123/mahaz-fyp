import { Shield, Lock, Eye, Database, FileText } from 'lucide-react';
import { AuthContextType } from '../../App';

interface PrivacyPageProps {
  authContext: AuthContextType;
}

export function PrivacyPage({ authContext }: PrivacyPageProps) {
  const { language } = authContext;

  const t = {
    privacy: language === 'en' ? 'Privacy Policy' : 'رازداری کی پالیسی',
    terms: language === 'en' ? 'Terms & Conditions' : 'شرائط و ضوابط',
    lastUpdated: language === 'en' ? 'Last Updated: November 30, 2025' : 'آخری اپ ڈیٹ: 30 نومبر 2025'
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        {/* Privacy Policy */}
        <div className="bg-white rounded-xl shadow-sm p-8 mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Shield className="w-8 h-8 text-emerald-600" />
            <h1 className="text-3xl">{t.privacy}</h1>
          </div>
          <p className="text-sm text-gray-500 mb-8">{t.lastUpdated}</p>

          <div className="space-y-8 text-gray-700">
            <section>
              <h2 className="text-2xl mb-4">1. Information We Collect</h2>
              <p className="mb-4">We collect information that you provide directly to us, including:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Name, email address, phone number</li>
                <li>CNIC or passport information for booking verification</li>
                <li>Payment information (processed securely through Stripe)</li>
                <li>GPS location data when filing complaints</li>
                <li>Booking history and preferences</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-4">
                <Lock className="w-5 h-5 text-emerald-600" />
                <h2 className="text-2xl">2. How We Use Your Information</h2>
              </div>
              <ul className="list-disc pl-6 space-y-2">
                <li>To process and manage your bookings</li>
                <li>To communicate with you about your reservations</li>
                <li>To verify your identity for safety purposes</li>
                <li>To respond to complaints and safety concerns</li>
                <li>To improve our services and user experience</li>
                <li>To send promotional emails (with your consent)</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-4">
                <Database className="w-5 h-5 text-emerald-600" />
                <h2 className="text-2xl">3. Data Storage and Security</h2>
              </div>
              <p className="mb-4">We implement industry-standard security measures to protect your data:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>All data is encrypted in transit using SSL/TLS</li>
                <li>Payment information is processed through PCI-compliant Stripe</li>
                <li>Personal documents (CNIC/Passport) are stored securely with restricted access</li>
                <li>Regular security audits and updates</li>
                <li>Two-factor authentication for partner accounts</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-4">
                <Eye className="w-5 h-5 text-emerald-600" />
                <h2 className="text-2xl">4. Information Sharing</h2>
              </div>
              <p className="mb-4">We share your information only in these circumstances:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>With hotel/transport partners to fulfill your booking</li>
                <li>With local authorities when filing GPS-enabled complaints</li>
                <li>With payment processors to complete transactions</li>
                <li>When required by law or legal process</li>
              </ul>
              <p className="mt-4">We NEVER sell your personal information to third parties.</p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">5. Your Rights</h2>
              <p className="mb-4">You have the right to:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Access your personal data</li>
                <li>Request corrections to your information</li>
                <li>Delete your account and associated data</li>
                <li>Opt-out of promotional communications</li>
                <li>Request a copy of your data</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">6. Cookies</h2>
              <p>We use cookies to improve your browsing experience, remember your preferences, and analyze site traffic. You can control cookie settings through your browser.</p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">7. Children's Privacy</h2>
              <p>Our services are not directed to individuals under 18. We do not knowingly collect personal information from children.</p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">8. Contact Us</h2>
              <p>For privacy concerns or to exercise your rights, contact us at:</p>
              <p className="mt-2">Email: privacy@northernpaktours.pk</p>
              <p>Phone: +92 300 1234567</p>
            </section>
          </div>
        </div>

        {/* Terms & Conditions */}
        <div className="bg-white rounded-xl shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <FileText className="w-8 h-8 text-emerald-600" />
            <h1 className="text-3xl">{t.terms}</h1>
          </div>
          <p className="text-sm text-gray-500 mb-8">{t.lastUpdated}</p>

          <div className="space-y-8 text-gray-700">
            <section>
              <h2 className="text-2xl mb-4">1. Acceptance of Terms</h2>
              <p>By accessing and using Northern Pakistan Tours, you accept and agree to be bound by these Terms and Conditions.</p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">2. User Accounts</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>You must be 18+ years old to create an account</li>
                <li>You are responsible for maintaining account security</li>
                <li>One person or business per account</li>
                <li>Partner accounts require admin approval</li>
                <li>False information may result in account termination</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">3. Booking and Payments</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>All bookings are subject to availability</li>
                <li>Prices are in Pakistani Rupees (PKR)</li>
                <li>Payment must be made at time of booking</li>
                <li>Cancellation policies vary by partner</li>
                <li>Refunds processed within 5-7 business days</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">4. Partner Responsibilities</h2>
              <p className="mb-4">Hotel and Transport Partners must:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide accurate information about services</li>
                <li>Honor confirmed bookings</li>
                <li>Maintain quality and safety standards</li>
                <li>Respond to customer inquiries promptly</li>
                <li>Follow cancellation policies</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">5. Traveler Responsibilities</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Provide accurate booking information</li>
                <li>Arrive on time for bookings</li>
                <li>Respect local customs and laws</li>
                <li>Report issues through proper channels</li>
                <li>Leave honest reviews</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">6. Prohibited Activities</h2>
              <ul className="list-disc pl-6 space-y-2">
                <li>Fraudulent bookings or payments</li>
                <li>Harassment of partners or other users</li>
                <li>Posting false reviews</li>
                <li>Unauthorized use of platform</li>
                <li>Violation of local laws</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">7. Limitation of Liability</h2>
              <p>Northern Pakistan Tours acts as a platform connecting travelers with service providers. We are not liable for:</p>
              <ul className="list-disc pl-6 space-y-2 mt-4">
                <li>Quality of services provided by partners</li>
                <li>Accidents or injuries during travel</li>
                <li>Weather-related cancellations</li>
                <li>Loss or damage to personal property</li>
                <li>Changes in partner availability</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl mb-4">8. Dispute Resolution</h2>
              <p>In case of disputes, we encourage users to first contact our support team. Unresolved issues may be subject to arbitration under Pakistani law.</p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">9. Changes to Terms</h2>
              <p>We reserve the right to modify these terms at any time. Continued use of the platform constitutes acceptance of updated terms.</p>
            </section>

            <section>
              <h2 className="text-2xl mb-4">10. Contact Information</h2>
              <p>For questions about these terms, contact:</p>
              <p className="mt-2">Email: legal@northernpaktours.pk</p>
              <p>Phone: +92 300 1234567</p>
              <p>Address: Islamabad, Pakistan</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

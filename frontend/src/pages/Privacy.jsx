import React from 'react';

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Privacy Policy</h1>
          <p className="text-sm text-gray-600 mb-8">Effective Date: September 25, 2025</p>
          
          <div className="prose prose-gray max-w-none space-y-6">
            <p className="text-gray-700 leading-relaxed">
              HomeBuddy Services ("we," "our," or "us") values your privacy. This Privacy Policy explains how we collect, use, disclose, and protect your personal information when you use our website, mobile applications, and related services (collectively, the "Platform"). By using the Platform, you agree to the terms of this Privacy Policy.
            </p>

            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Information We Collect</h2>
                <p className="text-gray-700 leading-relaxed mb-3">
                  When you use our Platform, we may collect the following types of information:
                </p>
                <div className="space-y-3 ml-4">
                  <p className="text-gray-700">
                    <strong>Personal Information:</strong> Name, email address, phone number, home address, and other details you provide when creating an account or booking a service.
                  </p>
                  <p className="text-gray-700">
                    <strong>Service Details:</strong> Information about the services you book (e.g., cleaning, handyman, moving).
                  </p>
                  <p className="text-gray-700">
                    <strong>Payment Information:</strong> Although payments are currently accepted in cash, if we later introduce online payments, we may collect transaction data through secure third-party payment processors.
                  </p>
                  <p className="text-gray-700">
                    <strong>Usage Data:</strong> Information about how you use the Platform, including IP address, browser type, device details, and cookies.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">2. How We Use Your Information</h2>
                <p className="text-gray-700 leading-relaxed mb-3">We use your information to:</p>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li>Provide and manage bookings between Customers and Providers.</li>
                  <li>Communicate with you about your account, bookings, or support requests.</li>
                  <li>Improve the functionality, safety, and performance of our Platform.</li>
                  <li>Send updates, promotions, or service-related information (you may opt out at any time).</li>
                  <li>Comply with legal and regulatory requirements.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">3. Sharing of Information</h2>
                <p className="text-gray-700 leading-relaxed mb-3">We may share your information only in the following situations:</p>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li><strong>With Service Providers:</strong> To allow Providers to complete booked services.</li>
                  <li><strong>With Third-Party Partners:</strong> For payment processing (if applicable), background checks, or technical support.</li>
                  <li><strong>For Legal Reasons:</strong> If required by law, court order, or to protect the rights and safety of HomeBuddy Services, our users, or others.</li>
                  <li><strong>In Business Transfers:</strong> If we merge, sell, or restructure our business, personal information may be transferred.</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-3">
                  <strong>We do not sell your personal information to third parties.</strong>
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Data Storage & Security</h2>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li>Your information is stored securely and protected against unauthorized access, alteration, or disclosure.</li>
                  <li>While we take reasonable steps to protect your data, no system is 100% secure, and we cannot guarantee absolute security.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">5. Cookies & Tracking</h2>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li>We use cookies and similar technologies to improve your browsing experience and analyze Platform usage.</li>
                  <li>You can disable cookies in your browser settings, but some features of the Platform may not function properly.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Your Rights</h2>
                <p className="text-gray-700 leading-relaxed mb-3">You have the right to:</p>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li>Access and request a copy of your personal information.</li>
                  <li>Correct or update inaccurate information.</li>
                  <li>Withdraw consent to the collection and use of your information (subject to legal or contractual obligations).</li>
                  <li>Request deletion of your account and data, unless we are legally required to retain it.</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-3">
                  To exercise these rights, contact us at <strong>support@myhomebuddy.ca</strong>.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Data Retention</h2>
                <p className="text-gray-700 leading-relaxed">
                  We retain your information only as long as necessary to fulfill the purposes outlined in this Privacy Policy or as required by law.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Children's Privacy</h2>
                <p className="text-gray-700 leading-relaxed">
                  Our Platform is not directed to individuals under 18 years of age. We do not knowingly collect information from children.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Changes to This Policy</h2>
                <p className="text-gray-700 leading-relaxed">
                  We may update this Privacy Policy from time to time. The updated version will be posted on this page with a revised effective date. Continued use of the Platform after changes indicates your acceptance.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">10. Contact Us</h2>
                <p className="text-gray-700 leading-relaxed">
                  If you have any questions or concerns about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="mt-3 space-y-2">
                  <p className="text-gray-700">📧 <strong>support@myhomebuddy.ca</strong></p>
                  <p className="text-gray-700">📍 <strong>Vancouver, BC</strong></p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
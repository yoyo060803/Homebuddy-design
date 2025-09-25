import React from 'react';

const Terms = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">Terms and Conditions</h1>
          <p className="text-sm text-gray-600 mb-8">Effective Date: September 25, 2025</p>
          
          <div className="prose prose-gray max-w-none space-y-6">
            <div className="space-y-6">
              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">1. Acceptance of Terms</h2>
                <p className="text-gray-700 leading-relaxed">
                  By visiting or using the Platform, you confirm that you are at least 18 years old (or have parental/guardian consent) and capable of entering into legally binding agreements.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">2. Nature of Services</h2>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li>HomeBuddy Services provides an online marketplace that connects users ("Customers") with independent contractors or service providers ("Providers") for home-related and personal services, such as cleaning, handyman tasks, lawn care, and moving assistance.</li>
                  <li>We do not directly provide the services listed on the Platform.</li>
                  <li>Providers are independent contractors, not employees or agents of HomeBuddy Services.</li>
                  <li>We are not responsible for the quality, safety, or outcomes of services performed by Providers.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">3. User Accounts</h2>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li>To access certain features, you may be required to create an account.</li>
                  <li>You must provide accurate, current, and complete information.</li>
                  <li>You are responsible for maintaining the confidentiality of your account login details.</li>
                  <li>You are liable for all activities under your account.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">4. Payments</h2>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li>All payments are currently made in cash directly after the service is completed.</li>
                  <li>Payment is based on the time period booked through the Platform.</li>
                  <li>If you require additional time, you must book and confirm availability through the Platform first. Services cannot be extended without booking approval.</li>
                  <li>If the work is completed earlier than the booked time, you are still required to pay the full booked amount.</li>
                  <li>No partial refunds are offered for unused booked time.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">5. User Responsibilities</h2>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium text-gray-800 mb-2">Customers agree to:</p>
                    <ul className="list-disc ml-6 space-y-1 text-gray-700">
                      <li>Provide accurate service details.</li>
                      <li>Ensure a safe working environment for Providers.</li>
                      <li>Pay the agreed amount at the end of the service.</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 mb-2">Providers agree to:</p>
                    <ul className="list-disc ml-6 space-y-1 text-gray-700">
                      <li>Perform services with reasonable skill, care, and professionalism.</li>
                      <li>Hold any necessary licenses, permits, or insurance required by law.</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">6. Prohibited Conduct</h2>
                <p className="text-gray-700 leading-relaxed mb-3">You agree not to:</p>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li>Use the Platform for illegal purposes.</li>
                  <li>Misuse or disrupt the Platform.</li>
                  <li>Post false, misleading, or defamatory content.</li>
                  <li>Copy, modify, or distribute our intellectual property without permission.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">7. Intellectual Property</h2>
                <p className="text-gray-700 leading-relaxed">
                  All content on the Platform, including logos, text, graphics, and software, is the property of HomeBuddy Services or its licensors and is protected by intellectual property laws.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">8. Limitation of Liability</h2>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li>HomeBuddy Services is not responsible for any damages, losses, injuries, or disputes arising from services provided by Providers.</li>
                  <li>To the fullest extent permitted by law, our liability to you is limited to the amount you paid through the Platform for the relevant service.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">9. Cancellation Policy & Refund Policy</h2>
                <ul className="list-disc ml-6 space-y-2 text-gray-700">
                  <li>Customers may cancel a booking at least 3 days (72 hours) before the scheduled service to receive a full refund.</li>
                  <li>If a booking is cancelled within 2 days (48 hours) of the scheduled service, no refund will be provided.</li>
                  <li>Same-day cancellations and no-shows are also non-refundable.</li>
                  <li>If a Provider cancels due to unforeseen circumstances, Customers will receive the option to reschedule at no extra cost or receive a full refund.</li>
                  <li>All cancellations and rescheduling must be done through the Platform.</li>
                </ul>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">10. Privacy Policy</h2>
                <p className="text-gray-700 leading-relaxed">
                  Your use of the Platform is also governed by our Privacy Policy, which explains how we collect, use, and protect your personal information.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">11. Termination</h2>
                <p className="text-gray-700 leading-relaxed">
                  We reserve the right to suspend or terminate your account or access to the Platform if you violate these Terms or misuse our services.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">12. Governing Law</h2>
                <p className="text-gray-700 leading-relaxed">
                  These Terms are governed by and construed in accordance with the laws of the Province of British Columbia, Canada, without regard to conflict of law principles.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">13. Changes to Terms</h2>
                <p className="text-gray-700 leading-relaxed">
                  We may update these Terms from time to time. Any changes will be posted on the Platform with the updated effective date. Continued use of the Platform after changes means you accept the revised Terms.
                </p>
              </section>

              <section>
                <h2 className="text-xl font-semibold text-gray-900 mb-3">14. Contact Us</h2>
                <p className="text-gray-700 leading-relaxed">
                  If you have any questions about these Terms, please contact us:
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

export default Terms;
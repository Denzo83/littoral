export default function Terms() {
  return (
    <>
      {/* Hero */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-[#1E2D3D] to-[#2a3f52]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl lg:text-5xl text-white mb-4">Terms of Service</h1>
          <p className="text-white/60">Last updated: January 2025</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">1. Agreement to Terms</h2>
            <p className="text-gray-600 mb-6">
              By accessing or using Littoral AI's services, you agree to be bound by these Terms of Service. If you disagree with any part of these terms, you may not access our services.
            </p>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">2. Description of Services</h2>
            <p className="text-gray-600 mb-6">
              Littoral AI provides autonomous coastal erosion monitoring services, including drone surveys, data processing, AI analysis, and reporting. Services are provided according to the plan selected by the client.
            </p>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">3. User Accounts</h2>
            <p className="text-gray-600 mb-4">When you create an account, you agree to:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Provide accurate and complete information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Notify us immediately of any unauthorized access</li>
              <li>Accept responsibility for all activities under your account</li>
            </ul>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">4. Survey Services</h2>
            <p className="text-gray-600 mb-4">Our survey services are subject to the following conditions:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Surveys are conducted during suitable weather conditions</li>
              <li>Client must have appropriate permissions for the survey area</li>
              <li>Delivery times are estimates and may vary based on conditions</li>
              <li>Data accuracy is provided as specified in technical documentation</li>
            </ul>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">5. Intellectual Property</h2>
            <p className="text-gray-600 mb-6">
              Survey data and reports delivered to clients are owned by the client. Littoral AI retains ownership of all proprietary technology, algorithms, and software used to provide services. We may use anonymized and aggregated data for research and service improvement.
            </p>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">6. Payment Terms</h2>
            <p className="text-gray-600 mb-4">Payment terms vary by plan:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>Starter:</strong> Payment due upon survey completion</li>
              <li><strong>Professional:</strong> Quarterly payment in advance</li>
              <li><strong>Enterprise:</strong> As specified in your contract</li>
            </ul>
            <p className="text-gray-600 mb-6">
              All fees are in Australian Dollars (AUD) unless otherwise specified. Late payments may incur additional charges.
            </p>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">7. Limitation of Liability</h2>
            <p className="text-gray-600 mb-6">
              To the maximum extent permitted by law, Littoral AI shall not be liable for any indirect, incidental, special, consequential, or punitive damages. Our total liability shall not exceed the amount paid by you for services in the twelve months preceding the claim.
            </p>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">8. Disclaimer of Warranties</h2>
            <p className="text-gray-600 mb-6">
              Services are provided "as is" without warranties of any kind. While we strive for accuracy, survey data should be independently verified for critical applications. We do not guarantee that services will be uninterrupted or error-free.
            </p>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">9. Termination</h2>
            <p className="text-gray-600 mb-6">
              Either party may terminate services with 30 days written notice. Upon termination, you will have 30 days to download your data before it is deleted. Fees paid are non-refundable unless otherwise specified.
            </p>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">10. Governing Law</h2>
            <p className="text-gray-600 mb-6">
              These Terms are governed by the laws of New South Wales, Australia. Any disputes shall be resolved in the courts of New South Wales.
            </p>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">11. Changes to Terms</h2>
            <p className="text-gray-600 mb-6">
              We reserve the right to modify these Terms at any time. We will provide notice of significant changes via email or through our platform. Continued use of services after changes constitutes acceptance of the new Terms.
            </p>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">12. Contact</h2>
            <p className="text-gray-600 mb-6">
              For questions about these Terms, please contact us at:
            </p>
            <p className="text-gray-600 mb-6">
              <strong>Email:</strong> legal@littoral.ai<br />
              <strong>Address:</strong> Newcastle, NSW, Australia
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

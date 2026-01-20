export default function Privacy() {
  return (
    <>
      {/* Hero */}
      <section className="py-12 lg:py-16 bg-gradient-to-br from-[#1E2D3D] to-[#2a3f52]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl lg:text-5xl text-white mb-4">Privacy Policy</h1>
          <p className="text-white/60">Last updated: January 2025</p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">1. Introduction</h2>
            <p className="text-gray-600 mb-6">
              Littoral AI ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our coastal monitoring services and website.
            </p>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">2. Information We Collect</h2>
            <p className="text-gray-600 mb-4">We may collect the following types of information:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li><strong>Personal Information:</strong> Name, email address, phone number, organization name when you contact us or create an account.</li>
              <li><strong>Survey Data:</strong> Geographic coordinates, aerial imagery, LiDAR point clouds, and derived terrain models from coastal surveys.</li>
              <li><strong>Usage Data:</strong> Information about how you interact with our platform, including access times and pages viewed.</li>
              <li><strong>Technical Data:</strong> IP address, browser type, device information collected automatically.</li>
            </ul>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">3. How We Use Your Information</h2>
            <p className="text-gray-600 mb-4">We use the collected information to:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Provide and maintain our coastal monitoring services</li>
              <li>Process and deliver survey data and reports</li>
              <li>Communicate with you about our services</li>
              <li>Improve our platform and develop new features</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">4. Data Security</h2>
            <p className="text-gray-600 mb-6">
              We implement appropriate technical and organizational security measures to protect your data. Survey data is encrypted in transit and at rest. Access to client data is restricted to authorized personnel only.
            </p>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">5. Data Retention</h2>
            <p className="text-gray-600 mb-6">
              We retain your survey data according to your plan's data retention period. Personal information is retained as long as your account is active or as needed to provide services. You may request deletion of your data at any time.
            </p>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">6. Data Sharing</h2>
            <p className="text-gray-600 mb-4">We do not sell your personal information. We may share data with:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Service providers who assist in operating our platform</li>
              <li>Legal authorities when required by law</li>
              <li>Third parties with your explicit consent</li>
            </ul>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">7. Your Rights</h2>
            <p className="text-gray-600 mb-4">Under Australian Privacy Principles, you have the right to:</p>
            <ul className="list-disc pl-6 text-gray-600 space-y-2 mb-6">
              <li>Access your personal information</li>
              <li>Correct inaccurate information</li>
              <li>Request deletion of your data</li>
              <li>Opt out of marketing communications</li>
            </ul>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">8. Contact Us</h2>
            <p className="text-gray-600 mb-6">
              If you have questions about this Privacy Policy or wish to exercise your rights, please contact us at:
            </p>
            <p className="text-gray-600 mb-6">
              <strong>Email:</strong> privacy@littoral.ai<br />
              <strong>Address:</strong> Newcastle, NSW, Australia
            </p>

            <h2 className="font-heading text-2xl text-[#1E2D3D] mt-8 mb-4">9. Changes to This Policy</h2>
            <p className="text-gray-600 mb-6">
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

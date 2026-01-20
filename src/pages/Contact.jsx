import { useState } from 'react';
import { siteData, colors } from '../App';

export default function Contact() {
  const { contact, brand } = siteData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, you'd send this to a backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-20" style={{ background: `linear-gradient(135deg, ${colors.drone} 0%, #2a3f52 100%)` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl lg:text-5xl text-white mb-6">Get in Touch</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Ready to protect your coastline? Let's talk about your monitoring needs.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="font-heading text-2xl mb-6" style={{ color: colors.drone }}>Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${colors.sensor}20`, color: colors.drone }}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: colors.drone }}>Email</h3>
                    <a 
                      href={`mailto:${contact.email}`} 
                      className="hover:opacity-80 transition-opacity"
                      style={{ color: colors.mid }}
                    >
                      {contact.email}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div 
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${colors.sensor}20`, color: colors.drone }}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1" style={{ color: colors.drone }}>Location</h3>
                    <p className="text-gray-600">{contact.address}</p>
                  </div>
                </div>
              </div>

              <div 
                className="mt-12 p-6 rounded-xl"
                style={{ backgroundColor: siteData.colors.ui.backgroundAlt }}
              >
                <h3 className="font-semibold mb-3" style={{ color: colors.drone }}>Book a Demo</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Want to see {brand.name} in action? We offer free 30-minute consultations to discuss your coastal monitoring needs and demonstrate our platform.
                </p>
                <p className="text-sm" style={{ color: colors.mid }}>
                  Fill out the form and we'll schedule a time that works for you.
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <div 
              className="rounded-2xl p-8"
              style={{ backgroundColor: siteData.colors.ui.backgroundAlt }}
            >
              {submitted ? (
                <div className="text-center py-12">
                  <div 
                    className="w-16 h-16 rounded-full mx-auto mb-6 flex items-center justify-center"
                    style={{ backgroundColor: '#48A9A6' }}
                  >
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
                    </svg>
                  </div>
                  <h3 className="font-heading text-2xl mb-4" style={{ color: colors.drone }}>Message Sent!</h3>
                  <p className="text-gray-600">
                    Thanks for reaching out. We'll get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: colors.drone }}>
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 bg-white"
                      style={{ '--tw-ring-color': colors.sensor }}
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: colors.drone }}>
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 bg-white"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: colors.drone }}>
                      Organization
                    </label>
                    <input
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 bg-white"
                      placeholder="Your organization (optional)"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2" style={{ color: colors.drone }}>
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 bg-white resize-none"
                      placeholder="Tell us about your coastal monitoring needs..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90"
                    style={{ backgroundColor: colors.drone }}
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

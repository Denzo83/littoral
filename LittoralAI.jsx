import { useState } from 'react';

// Littoral AI Logo Component
const Logo = ({ variant = 'dark', size = 40 }) => {
  const colors = {
    dark: { drone: '#1E2D3D', sensor: '#7EB5C9', mid: '#5B8FA6', sand: '#D4C5A9' },
    light: { drone: '#FFFFFF', sensor: '#7EB5C9', mid: '#7EB5C9', sand: '#D4C5A9' }
  };
  const c = colors[variant];
  const scale = size / 100;
  
  return (
    <svg width={size * 1.5} height={size * 1.4} viewBox="-60 -60 160 150">
      <path d={`M15,-55 L15,-25 L-35,-25 L-35,25 L15,25 L15,40 L50,40 L50,25 L65,25 L65,-25 L50,-25 L50,-55 Z`} fill={c.drone}/>
      <circle cx="32" cy="8" r="14" fill={c.sensor}/>
      <path d="M-55,38 L32,78 L95,48" stroke={c.drone} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M-55,56 L32,96 L95,66" stroke={c.mid} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M-55,74 L32,114 L95,84" stroke={c.sand} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
};

// Icon Components
const Icons = {
  building: () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>,
  compass: () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>,
  microscope: () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>,
  home: () => <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>,
  target: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" strokeWidth={1.5}/><circle cx="12" cy="12" r="6" strokeWidth={1.5}/><circle cx="12" cy="12" r="2" strokeWidth={1.5}/></svg>,
  clock: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>,
  layers: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>,
  fileText: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>,
  download: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>,
  shield: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>,
  check: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>,
  chevronRight: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>,
  menu: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>,
  x: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>,
};

export default function LittoralAI() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', organization: '', message: '' });

  const colors = {
    drone: '#1E2D3D',
    sensor: '#7EB5C9',
    mid: '#5B8FA6',
    sand: '#D4C5A9',
  };

  const solutions = [
    { id: 'councils', title: 'Local Councils', description: 'Monitor public beaches and infrastructure with automated quarterly surveys. Receive instant alerts when erosion exceeds thresholds.', icon: 'building', features: ['Automated survey scheduling', 'Erosion threshold alerts', 'Public reporting dashboards', 'Historical trend analysis'] },
    { id: 'engineers', title: 'Coastal Engineers', description: 'Access high-resolution point cloud data and volumetric analysis for seawall design and environmental impact assessments.', icon: 'compass', features: ['LiDAR point cloud export', 'Volumetric change detection', 'Cross-section analysis', 'CAD/GIS integration'] },
    { id: 'researchers', title: 'Researchers', description: 'Build long-term datasets with consistent methodology. Compare sites across regions and correlate erosion with climate data.', icon: 'microscope', features: ['Multi-site comparison', 'Climate data integration', 'API access for analysis', 'Academic licensing'] },
    { id: 'developers', title: 'Property Developers', description: 'Assess coastal risk before acquisition with detailed erosion projections and regulatory compliance reports.', icon: 'home', features: ['Risk assessment reports', 'Erosion projections', 'Regulatory compliance', 'Insurance documentation'] },
  ];

  const process = [
    { step: 1, title: 'Autonomous Flight', description: 'Our drones execute pre-programmed survey patterns with RTK-GPS positioning, capturing overlapping imagery and LiDAR returns.' },
    { step: 2, title: 'Data Processing', description: 'Raw sensor data is processed using photogrammetry and point cloud algorithms to generate dense 3D terrain models.' },
    { step: 3, title: 'AI Analysis', description: 'Machine learning models compare surveys against historical baselines, automatically detecting erosion patterns.' },
    { step: 4, title: 'Actionable Reports', description: 'Receive clear visualizations, volumetric calculations, and trend projections within 48 hours.' },
  ];

  const features = [
    { title: 'Survey-Grade Precision', description: 'RTK-GPS and LiDAR fusion delivers centimeter-accurate terrain models.', icon: 'target' },
    { title: 'Automated Monitoring', description: 'Schedule recurring surveys and receive automatic erosion alerts.', icon: 'clock' },
    { title: 'Historical Comparison', description: 'Track changes with side-by-side visualizations and volumetric analysis.', icon: 'layers' },
    { title: 'Instant Reporting', description: 'Generate professional PDF reports for stakeholders and regulators.', icon: 'fileText' },
    { title: 'Data Export', description: 'Export point clouds, DEMs, and orthomosaics in standard formats.', icon: 'download' },
    { title: 'Secure Platform', description: 'Your survey data is encrypted and accessible only to your team.', icon: 'shield' },
  ];

  const plans = [
    { name: 'Starter', price: '$990', period: 'per survey', description: 'One-off assessments or annual monitoring', features: ['Single site survey', 'Up to 2km coastline', '3D terrain model', 'PDF summary report', '30-day data retention'] },
    { name: 'Professional', price: '$2,490', period: 'per quarter', description: 'Ongoing monitoring with trend analysis', features: ['Quarterly surveys', 'Up to 5km coastline', 'Change detection analysis', 'Dashboard access', 'Point cloud export', '12-month data retention'], popular: true },
    { name: 'Enterprise', price: 'Custom', period: '', description: 'Multi-site programs with dedicated support', features: ['Unlimited surveys', 'Multiple sites', 'API access', 'Custom integrations', 'Dedicated account manager', 'Unlimited retention'] },
  ];

  return (
    <div className="min-h-screen bg-[#FAFAFA]" style={{ fontFamily: 'Inter, sans-serif' }}>
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1E2D3D] shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <Logo variant="light" size={32} />
              <span className="text-white text-xl tracking-wide" style={{ fontFamily: 'Squada One, sans-serif' }}>LITTORAL AI</span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              {['Solutions', 'Technology', 'Pricing', 'About', 'Contact'].map(item => (
                <a key={item} href={`#${item.toLowerCase()}`} className="text-white/80 hover:text-white text-sm font-medium transition-colors">{item}</a>
              ))}
              <a href="#demo" className="px-4 py-2 rounded-lg text-sm font-semibold transition-all" style={{ backgroundColor: colors.sensor, color: colors.drone }}>Book a Demo</a>
            </div>
            
            <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <Icons.x /> : <Icons.menu />}
            </button>
          </div>
        </div>
        
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1E2D3D] border-t border-white/10 px-4 py-4">
            {['Solutions', 'Technology', 'Pricing', 'About', 'Contact'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="block py-2 text-white/80 hover:text-white">{item}</a>
            ))}
            <a href="#demo" className="block mt-4 px-4 py-2 rounded-lg text-center font-semibold" style={{ backgroundColor: colors.sensor, color: colors.drone }}>Book a Demo</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 lg:pt-32 lg:pb-24" style={{ background: `linear-gradient(135deg, ${colors.drone} 0%, #2a3f52 100%)` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-5xl xl:text-6xl text-white leading-tight mb-6" style={{ fontFamily: 'Squada One, sans-serif' }}>
                Track Coastal Change <span style={{ color: colors.sensor }}>Before It's Too Late</span>
              </h1>
              <p className="text-lg text-white/80 mb-8 leading-relaxed">
                AI-powered drone surveys delivering centimeter-accurate erosion monitoring for councils, engineers, and researchers.
              </p>
              <div className="flex flex-wrap gap-4 mb-12">
                <a href="#demo" className="px-6 py-3 rounded-lg font-semibold text-lg transition-all hover:scale-105" style={{ backgroundColor: colors.sensor, color: colors.drone }}>
                  Get Started
                </a>
                <a href="#technology" className="px-6 py-3 rounded-lg font-semibold text-lg border-2 border-white/30 text-white hover:bg-white/10 transition-all">
                  See How It Works
                </a>
              </div>
              <div className="grid grid-cols-3 gap-6">
                {[{ value: '±2cm', label: 'Accuracy' }, { value: '10x', label: 'Faster' }, { value: '90%', label: 'Cost Savings' }].map(stat => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl lg:text-4xl font-bold mb-1" style={{ color: colors.sensor, fontFamily: 'Squada One, sans-serif' }}>{stat.value}</div>
                    <div className="text-white/60 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute -inset-4 rounded-full opacity-20" style={{ background: `radial-gradient(circle, ${colors.sensor} 0%, transparent 70%)` }}></div>
                <Logo variant="light" size={280} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4" style={{ fontFamily: 'Squada One, sans-serif', color: colors.drone }}>Solutions</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Comprehensive coastal intelligence for every stakeholder</p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map(solution => (
              <div key={solution.id} className="p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow bg-white">
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6" style={{ backgroundColor: `${colors.sensor}20`, color: colors.drone }}>
                  {Icons[solution.icon]()}
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: colors.drone }}>{solution.title}</h3>
                <p className="text-gray-600 mb-6">{solution.description}</p>
                <ul className="space-y-2">
                  {solution.features.map(feature => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-600">
                      <span style={{ color: colors.sensor }}><Icons.check /></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section id="technology" className="py-20" style={{ backgroundColor: '#F0F4F6' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4" style={{ fontFamily: 'Squada One, sans-serif', color: colors.drone }}>Technology</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">Survey-grade accuracy meets autonomous intelligence</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {process.map(item => (
              <div key={item.step} className="relative">
                <div className="bg-white rounded-2xl p-6 h-full shadow-sm">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mb-4" style={{ backgroundColor: colors.drone }}>
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: colors.drone }}>{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
                {item.step < 4 && <div className="hidden md:block absolute top-12 -right-3 text-gray-300"><Icons.chevronRight /></div>}
              </div>
            ))}
          </div>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 p-8 rounded-2xl" style={{ backgroundColor: colors.drone }}>
            {[{ value: '±2cm', label: 'Vertical Accuracy' }, { value: '5km', label: 'Coverage Per Flight' }, { value: '61MP', label: 'Photogrammetry' }, { value: '48hrs', label: 'Turnaround' }].map(spec => (
              <div key={spec.label} className="text-center">
                <div className="text-2xl lg:text-3xl font-bold mb-1" style={{ color: colors.sensor, fontFamily: 'Squada One, sans-serif' }}>{spec.value}</div>
                <div className="text-white/70 text-sm">{spec.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4" style={{ fontFamily: 'Squada One, sans-serif', color: colors.drone }}>Why Littoral AI</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map(feature => (
              <div key={feature.title} className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${colors.sand}40`, color: colors.drone }}>
                  {Icons[feature.icon]()}
                </div>
                <div>
                  <h3 className="font-bold mb-2" style={{ color: colors.drone }}>{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20" style={{ backgroundColor: '#F0F4F6' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl mb-4" style={{ fontFamily: 'Squada One, sans-serif', color: colors.drone }}>Pricing</h2>
            <p className="text-lg text-gray-600">Flexible plans for every monitoring need</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map(plan => (
              <div key={plan.name} className={`rounded-2xl p-8 ${plan.popular ? 'ring-2 shadow-xl scale-105' : 'bg-white shadow-sm'}`} style={{ backgroundColor: 'white', ringColor: colors.sensor }}>
                {plan.popular && <div className="text-xs font-bold uppercase tracking-wide mb-4" style={{ color: colors.sensor }}>Most Popular</div>}
                <h3 className="text-xl font-bold mb-2" style={{ color: colors.drone }}>{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-4xl font-bold" style={{ color: colors.drone, fontFamily: 'Squada One, sans-serif' }}>{plan.price}</span>
                  {plan.period && <span className="text-gray-500 text-sm">{plan.period}</span>}
                </div>
                <p className="text-gray-600 text-sm mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map(feature => (
                    <li key={feature} className="flex items-center gap-2 text-sm">
                      <span style={{ color: colors.sensor }}><Icons.check /></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-3 rounded-lg font-semibold transition-all ${plan.popular ? 'text-white' : ''}`} style={{ backgroundColor: plan.popular ? colors.drone : `${colors.sensor}30`, color: plan.popular ? 'white' : colors.drone }}>
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl mb-6" style={{ fontFamily: 'Squada One, sans-serif', color: colors.drone }}>About Littoral AI</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Littoral AI was founded in Newcastle, Australia—a region where coastal erosion threatens homes, infrastructure, and iconic beaches like Stockton. We combine surveying expertise with cutting-edge AI to make professional-grade coastal monitoring accessible and affordable.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Our mission is to give coastal communities the data they need to understand, predict, and respond to erosion before it becomes a crisis.
              </p>
              <div className="flex items-center gap-4 p-6 rounded-xl" style={{ backgroundColor: `${colors.sensor}15` }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white" style={{ backgroundColor: colors.drone }}>KT</div>
                <div>
                  <div className="font-bold" style={{ color: colors.drone }}>Kyle Thompson</div>
                  <div className="text-sm" style={{ color: colors.mid }}>Founder & CEO</div>
                </div>
              </div>
            </div>
            <div className="flex justify-center">
              <div className="p-8 rounded-2xl" style={{ backgroundColor: colors.drone }}>
                <Logo variant="light" size={200} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20" style={{ background: `linear-gradient(135deg, ${colors.drone} 0%, #2a3f52 100%)` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl lg:text-4xl text-white mb-6" style={{ fontFamily: 'Squada One, sans-serif' }}>Get in Touch</h2>
              <p className="text-white/80 mb-8 text-lg">Ready to protect your coastline? Let's talk about your monitoring needs.</p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${colors.sensor}30` }}>
                    <span className="text-white">✉</span>
                  </div>
                  <span className="text-white">hello@littoral.ai</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: `${colors.sensor}30` }}>
                    <span className="text-white">📍</span>
                  </div>
                  <span className="text-white">Newcastle, NSW, Australia</span>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8">
              <form className="space-y-4" id="demo">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: colors.drone }}>Name</label>
                  <input type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2" style={{ focusRingColor: colors.sensor }} placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: colors.drone }}>Email</label>
                  <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2" placeholder="you@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: colors.drone }}>Organization</label>
                  <input type="text" value={formData.organization} onChange={e => setFormData({...formData, organization: e.target.value})} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2" placeholder="Your organization" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: colors.drone }}>Message</label>
                  <textarea value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} rows={4} className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2" placeholder="Tell us about your project..." />
                </div>
                <button type="submit" className="w-full py-3 rounded-lg font-semibold text-white transition-all hover:opacity-90" style={{ backgroundColor: colors.drone }}>
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12" style={{ backgroundColor: colors.drone }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <Logo variant="light" size={28} />
              <span className="text-white text-lg" style={{ fontFamily: 'Squada One, sans-serif' }}>LITTORAL AI</span>
            </div>
            <div className="flex gap-6 text-white/60 text-sm">
              <a href="/privacy" className="hover:text-white">Privacy Policy</a>
              <a href="/terms" className="hover:text-white">Terms of Service</a>
            </div>
            <div className="text-white/60 text-sm">
              © 2025 Littoral AI. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

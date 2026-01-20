import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import siteData from './data/siteData.json';

// Pages
import Home from './pages/Home';
import Solutions from './pages/Solutions';
import Technology from './pages/Technology';
import Pricing from './pages/Pricing';
import About from './pages/About';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';

// Get colors from JSON
const colors = siteData.colors.primary;

// Logo Component (icon only) - uses colors from JSON
const Logo = ({ size = 40 }) => (
  <svg width={size * 1.5} height={size * 1.4} viewBox="-70 -70 180 200">
    <path d="M15,-55 L15,-25 L-35,-25 L-35,25 L15,25 L15,40 L50,40 L50,25 L65,25 L65,-25 L50,-25 L50,-55 Z" fill="#FFFFFF"/>
    <circle cx="32" cy="8" r="14" fill={colors.sensor}/>
    <path d="M-55,38 L32,78 L95,48" stroke="#FFFFFF" strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M-55,56 L32,96 L95,66" stroke={colors.sensor} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M-55,74 L32,114 L95,84" stroke={colors.sand} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Logo for light backgrounds
const LogoDark = ({ size = 40 }) => (
  <svg width={size * 1.5} height={size * 1.4} viewBox="-70 -70 180 200">
    <path d="M15,-55 L15,-25 L-35,-25 L-35,25 L15,25 L15,40 L50,40 L50,25 L65,25 L65,-25 L50,-25 L50,-55 Z" fill={colors.drone}/>
    <circle cx="32" cy="8" r="14" fill={colors.sensor}/>
    <path d="M-55,38 L32,78 L95,48" stroke={colors.drone} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M-55,56 L32,96 L95,66" stroke={colors.mid} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M-55,74 L32,114 L95,84" stroke={colors.sand} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Icons
export const Icons = {
  menu: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>,
  x: () => <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/></svg>,
  check: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>,
  chevronRight: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7"/></svg>,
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
};

// Header Component - Sticky with solid color, logo only
function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { navigation } = siteData;

  const isActive = (path) => location.pathname === path;

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50" style={{ backgroundColor: colors.drone }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo only - no text */}
          <Link to="/" className="flex items-center">
            <Logo size={36} />
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navigation.links.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className="text-sm font-medium transition-colors text-white/80 hover:text-white"
                style={isActive(link.path) ? { color: colors.sensor } : {}}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={navigation.cta.path}
              className="px-4 py-2 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
              style={{ backgroundColor: colors.sensor, color: colors.drone }}
            >
              {navigation.cta.label}
            </Link>
          </nav>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white p-2" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <Icons.x /> : <Icons.menu />}
          </button>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10" style={{ backgroundColor: colors.drone }}>
          <div className="px-4 py-4 space-y-2">
            {navigation.links.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className="block py-2 px-3 rounded-lg transition-colors text-white/80 hover:bg-white/5 hover:text-white"
                style={isActive(link.path) ? { color: colors.sensor, backgroundColor: 'rgba(255,255,255,0.1)' } : {}}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to={navigation.cta.path}
              className="block mt-4 px-4 py-3 rounded-lg text-center font-semibold"
              style={{ backgroundColor: colors.sensor, color: colors.drone }}
            >
              {navigation.cta.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

// Footer Component
function Footer() {
  const { footer } = siteData;
  
  return (
    <footer className="py-12" style={{ backgroundColor: colors.drone }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <Link to="/" className="flex items-center">
            <Logo size={28} />
          </Link>
          <div className="flex gap-6 text-white/60 text-sm">
            {footer.links.map(link => (
              <Link key={link.path} to={link.path} className="hover:text-white transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
          <div className="text-white/60 text-sm">
            {footer.copyright}
          </div>
        </div>
      </div>
    </footer>
  );
}

// Main App
export default function App() {
  const location = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="min-h-screen" style={{ backgroundColor: siteData.colors.ui.background }}>
      <Header />
      <main className="pt-16"> {/* Padding for fixed header */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/technology" element={<Technology />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

// Export components and data for use in other components
export { Logo, LogoDark, siteData, colors };

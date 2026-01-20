import { Link } from 'react-router-dom';
import { Logo, Icons, siteData, colors } from '../App';

export default function Home() {
  const { hero, features } = siteData;

  return (
    <>
      {/* Hero Section */}
      <section className="py-16 lg:py-24" style={{ background: `linear-gradient(135deg, ${colors.drone} 0%, #2a3f52 100%)` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="font-heading text-4xl lg:text-5xl xl:text-6xl text-white leading-tight mb-6">
                {hero.headline} <span style={{ color: colors.sensor }}>{hero.headlineAccent}</span>
              </h1>
              <p className="text-lg text-white/80 mb-8 leading-relaxed">
                {hero.subheadline}
              </p>
              <div className="flex flex-wrap gap-4 mb-12">
                <Link
                  to={hero.primaryCta.path}
                  className="px-6 py-3 rounded-lg font-semibold text-lg transition-all hover:scale-105"
                  style={{ backgroundColor: colors.sensor, color: colors.drone }}
                >
                  {hero.primaryCta.label}
                </Link>
                <Link
                  to={hero.secondaryCta.path}
                  className="px-6 py-3 rounded-lg font-semibold text-lg border-2 border-white/30 text-white hover:bg-white/10 transition-all"
                >
                  {hero.secondaryCta.label}
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-6">
                {hero.stats.map(stat => (
                  <div key={stat.label} className="text-center">
                    <div className="font-heading text-3xl lg:text-4xl mb-1" style={{ color: colors.sensor }}>{stat.value}</div>
                    <div className="text-white/60 text-sm">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute -inset-4 rounded-full opacity-20" style={{ background: `radial-gradient(circle, ${colors.sensor} 0%, transparent 70%)` }}></div>
                <Logo size={280} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl lg:text-4xl mb-4" style={{ color: colors.drone }}>Why Littoral AI</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Professional-grade coastal monitoring made accessible
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map(feature => (
              <div key={feature.title} className="flex gap-4">
                <div 
                  className="flex-shrink-0 w-12 h-12 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${colors.sand}40`, color: colors.drone }}
                >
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

      {/* CTA Section */}
      <section className="py-20" style={{ backgroundColor: colors.drone }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl lg:text-4xl text-white mb-6">
            Ready to protect your coastline?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Get started with a free consultation to discuss your monitoring needs.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:scale-105"
            style={{ backgroundColor: colors.sensor, color: colors.drone }}
          >
            Book a Demo
          </Link>
        </div>
      </section>
    </>
  );
}

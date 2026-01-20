import { Link } from 'react-router-dom';
import { Icons, siteData, colors } from '../App';

export default function Solutions() {
  const { solutions } = siteData;

  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-20" style={{ background: `linear-gradient(135deg, ${colors.drone} 0%, #2a3f52 100%)` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl lg:text-5xl text-white mb-6">Solutions</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Comprehensive coastal intelligence for every stakeholder
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {solutions.map(solution => (
              <div
                key={solution.id}
                className="p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow bg-white"
              >
                <div 
                  className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                  style={{ backgroundColor: `${colors.sensor}20`, color: colors.drone }}
                >
                  {Icons[solution.icon]()}
                </div>
                <h3 className="text-2xl font-bold mb-3" style={{ color: colors.drone }}>{solution.title}</h3>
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

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: siteData.colors.ui.backgroundAlt }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl mb-4" style={{ color: colors.drone }}>
            Not sure which solution fits your needs?
          </h2>
          <p className="text-gray-600 mb-8">
            Our team can help you design a custom monitoring program.
          </p>
          <Link
            to="/contact"
            className="inline-block px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105"
            style={{ backgroundColor: colors.drone, color: 'white' }}
          >
            Talk to an Expert
          </Link>
        </div>
      </section>
    </>
  );
}

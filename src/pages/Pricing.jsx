import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icons, siteData, colors } from '../App';

export default function Pricing() {
  const { pricing } = siteData;
  const [hoveredPlan, setHoveredPlan] = useState(null);

  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-20" style={{ background: `linear-gradient(135deg, ${colors.drone} 0%, #2a3f52 100%)` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl lg:text-5xl text-white mb-6">Pricing</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Flexible plans for every monitoring need
          </p>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20" style={{ backgroundColor: siteData.colors.ui.backgroundAlt }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 items-stretch">
            {pricing.plans.map((plan, index) => {
              const isHovered = hoveredPlan === index;
              const isPopular = plan.popular;
              
              return (
                <div
                  key={plan.name}
                  className="relative rounded-2xl p-8 bg-white transition-all duration-300 ease-out cursor-pointer"
                  style={{
                    transform: isHovered ? 'scale(1.05)' : isPopular && !hoveredPlan ? 'scale(1.02)' : 'scale(1)',
                    boxShadow: isHovered 
                      ? '0 25px 50px -12px rgba(0, 0, 0, 0.25)' 
                      : isPopular 
                        ? '0 20px 40px -12px rgba(0, 0, 0, 0.15)' 
                        : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    zIndex: isHovered ? 10 : isPopular ? 5 : 1,
                    border: isHovered || isPopular ? `2px solid ${colors.sensor}` : '2px solid transparent',
                    opacity: hoveredPlan !== null && !isHovered ? 0.7 : 1,
                  }}
                  onMouseEnter={() => setHoveredPlan(index)}
                  onMouseLeave={() => setHoveredPlan(null)}
                >
                  {/* Popular badge */}
                  {isPopular && (
                    <div 
                      className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wide text-white"
                      style={{ backgroundColor: colors.sensor }}
                    >
                      Most Popular
                    </div>
                  )}
                  
                  <h3 className="text-xl font-bold mb-2" style={{ color: colors.drone }}>{plan.name}</h3>
                  
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="font-heading text-4xl" style={{ color: colors.drone }}>{plan.price}</span>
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
                  
                  <Link
                    to="/contact"
                    className="block w-full py-3 rounded-lg font-semibold text-center transition-all"
                    style={{
                      backgroundColor: isHovered || isPopular ? colors.drone : `${colors.sensor}30`,
                      color: isHovered || isPopular ? 'white' : colors.drone,
                    }}
                  >
                    {plan.cta}
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison highlight */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div 
            className="rounded-2xl p-8 text-center"
            style={{ backgroundColor: `${colors.sensor}15` }}
          >
            <h3 className="font-heading text-2xl mb-4" style={{ color: colors.drone }}>
              Not sure which plan is right for you?
            </h3>
            <p className="text-gray-600 mb-6">
              Our team can help you choose the best option based on your coastline length, 
              monitoring frequency, and reporting needs.
            </p>
            <Link
              to="/contact"
              className="inline-block px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105"
              style={{ backgroundColor: colors.drone, color: 'white' }}
            >
              Talk to an Expert
            </Link>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl text-center mb-12" style={{ color: colors.drone }}>
            Frequently Asked Questions
          </h2>
          <div className="space-y-6">
            {pricing.faqs.map(faq => (
              <div 
                key={faq.question} 
                className="p-6 rounded-xl transition-all hover:shadow-md"
                style={{ backgroundColor: siteData.colors.ui.backgroundAlt }}
              >
                <h3 className="font-bold mb-2" style={{ color: colors.drone }}>{faq.question}</h3>
                <p className="text-gray-600 text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

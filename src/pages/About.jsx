import { Logo, siteData, colors } from '../App';

export default function About() {
  const { about, team, assets } = siteData;

  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-20" style={{ background: `linear-gradient(135deg, ${colors.drone} 0%, #2a3f52 100%)` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl lg:text-5xl text-white mb-6">About {siteData.brand.name}</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Protecting Australia's coastlines with autonomous monitoring technology
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-heading text-3xl mb-6" style={{ color: colors.drone }}>Our Story</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {about.story}
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Traditional surveying methods are expensive, time-consuming, and often only performed after damage has occurred. We believed there had to be a better way.
              </p>
              <p className="text-gray-600 leading-relaxed">
                By combining surveying expertise with cutting-edge AI and autonomous drone technology, we've made professional-grade coastal monitoring accessible and affordable for councils, engineers, and researchers across Australia.
              </p>
            </div>
            <div className="flex justify-center">
              <div className="p-12 rounded-2xl" style={{ backgroundColor: colors.drone }}>
                <Logo size={200} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20" style={{ backgroundColor: siteData.colors.ui.backgroundAlt }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-3xl mb-6" style={{ color: colors.drone }}>Our Mission</h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            {about.mission}
          </p>
        </div>
      </section>

      {/* Team Section - Changed background to mid color for better contrast */}
      <section className="py-20" style={{ backgroundColor: colors.mid }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl text-white text-center mb-4">Our Team</h2>
          <p className="text-white/80 text-center mb-12 max-w-2xl mx-auto">
            A dedicated team of experts in surveying, technology, and business operations
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {team.map(member => (
              <div 
                key={member.id} 
                className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all hover:-translate-y-1"
              >
                {/* Profile Image */}
                <div 
                  className="w-20 h-20 rounded-full mx-auto mb-4 overflow-hidden"
                  style={{ backgroundColor: colors.drone }}
                >
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-bold mb-1" style={{ color: colors.drone }}>{member.name}</h3>
                <p className="text-sm mb-3" style={{ color: colors.sensor }}>{member.role}</p>
                <p className="text-gray-600 text-xs leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ backgroundColor: colors.drone }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-3xl text-white text-center mb-12">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {about.values.map(value => (
              <div key={value.title} className="text-center">
                <h3 className="text-xl font-bold mb-3" style={{ color: colors.sensor }}>{value.title}</h3>
                <p className="text-white/80">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

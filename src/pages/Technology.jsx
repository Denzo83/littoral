import { Icons, siteData, colors } from '../App';

export default function Technology() {
  const { technology } = siteData;

  const techStack = [
    {
      title: 'LiDAR Sensors',
      description: 'Survey-grade LiDAR captures precise elevation data through vegetation and in challenging lighting conditions.',
    },
    {
      title: 'Photogrammetry',
      description: '61MP camera system creates detailed orthomosaics and texture maps for visual analysis.',
    },
    {
      title: 'RTK-GPS',
      description: 'Real-time kinematic positioning ensures centimeter-accurate georeferencing.',
    },
    {
      title: 'AI Detection',
      description: 'Machine learning algorithms automatically identify erosion patterns and quantify changes.',
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="py-16 lg:py-20" style={{ background: `linear-gradient(135deg, ${colors.drone} 0%, #2a3f52 100%)` }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-4xl lg:text-5xl text-white mb-6">Technology</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Survey-grade accuracy meets autonomous intelligence
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="py-20" style={{ backgroundColor: siteData.colors.ui.backgroundAlt }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl lg:text-4xl mb-4" style={{ color: colors.drone }}>How It Works</h2>
            <p className="text-lg text-gray-600">From flight to actionable insights in 48 hours</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {technology.process.map((item, index) => (
              <div key={item.step} className="relative">
                <div className="bg-white rounded-2xl p-6 h-full shadow-sm">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold mb-4"
                    style={{ backgroundColor: colors.drone }}
                  >
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: colors.drone }}>{item.title}</h3>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-12 -right-3 text-gray-300">
                    <Icons.chevronRight />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specs */}
      <section className="py-16" style={{ backgroundColor: colors.drone }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl text-white text-center mb-12">Technical Specifications</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {technology.specs.map(spec => (
              <div key={spec.label} className="text-center">
                <div className="font-heading text-2xl lg:text-3xl mb-1" style={{ color: colors.sensor }}>{spec.value}</div>
                <div className="text-white/70 text-sm">{spec.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl lg:text-4xl mb-4" style={{ color: colors.drone }}>Our Technology Stack</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {techStack.map(tech => (
              <div 
                key={tech.title} 
                className="p-6 rounded-xl"
                style={{ backgroundColor: siteData.colors.ui.backgroundAlt }}
              >
                <h3 className="font-bold mb-2" style={{ color: colors.drone }}>{tech.title}</h3>
                <p className="text-gray-600 text-sm">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { useInView } from '../hooks';

const features = [
  {
    icon: '📊',
    title: 'Real-Time Analytics',
    description: 'Track every click with live dashboards. See geographic data, device types, referrers, and peak engagement times.',
  },
  {
    icon: '🔗',
    title: 'Custom Short Links',
    description: 'Create branded, memorable links with your own domain. Build trust and increase click-through rates by up to 34%.',
  },
  {
    icon: '📱',
    title: 'QR Code Generator',
    description: 'Instantly generate scannable QR codes for every link. Perfect for print materials, events, and offline campaigns.',
  },
  {
    icon: '🛡️',
    title: 'Link Security',
    description: 'Password-protect sensitive links. Set expiration dates and control who can access your content.',
  },
  {
    icon: '🚀',
    title: 'Bulk Operations',
    description: 'Shorten hundreds of URLs at once via CSV upload or our REST API. Built for teams that work at scale.',
  },
  {
    icon: '🔌',
    title: 'API & Integrations',
    description: 'Connect with Zapier, Slack, and 50+ tools. Full REST API with SDKs for Python, Node.js, and more.',
  },
];

export default function Features() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="features" className="relative py-24 sm:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-slide-up' : 'opacity-0'}`}>
          <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase">Features</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            Everything you need to{' '}
            <span className="gradient-text">manage links</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            From click tracking to custom domains, LinkShrink gives you all the tools
            to create, manage, and analyze your links in one place.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className={`glass-card rounded-2xl p-8 ${isInView ? 'animate-slide-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

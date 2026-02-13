import { useInView } from '../hooks';

const tiers = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'Perfect for personal projects and getting started.',
    features: [
      '1,000 links/month',
      'Basic analytics',
      'QR code generation',
      'Standard support',
      'API access (100 req/day)',
    ],
    cta: 'Start Free',
    highlighted: false,
  },
  {
    name: 'Pro',
    price: '$12',
    period: '/month',
    description: 'For growing businesses that need more power.',
    features: [
      '50,000 links/month',
      'Advanced analytics & reports',
      'Custom branded domains',
      'Bulk link creation',
      'Priority support',
      'Team collaboration (5 seats)',
      'API access (10K req/day)',
    ],
    cta: 'Start Pro Trial',
    highlighted: true,
  },
  {
    name: 'Enterprise',
    price: '$49',
    period: '/month',
    description: 'For teams and organizations at scale.',
    features: [
      'Unlimited links',
      'Custom analytics dashboard',
      'Multiple custom domains',
      'SSO & SAML authentication',
      'Dedicated account manager',
      'Unlimited team seats',
      'SLA & uptime guarantee',
      'White-label solution',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

export default function Pricing() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="pricing" className="relative py-24 sm:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-slide-up' : 'opacity-0'}`}>
          <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase">Pricing</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            Simple, <span className="gradient-text">transparent</span> pricing
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Start free and scale as you grow. No hidden fees, no surprises. Cancel anytime.
          </p>
        </div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
          {tiers.map((tier, i) => (
            <div
              key={tier.name}
              className={`relative rounded-2xl ${
                tier.highlighted
                  ? 'glass border-cyan-500/50 shadow-lg shadow-cyan-500/10 scale-[1.02] md:scale-105'
                  : 'glass-card'
              } p-8 ${isInView ? 'animate-slide-up' : 'opacity-0'}`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              {tier.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-cyan-600 to-teal-600 text-white text-xs font-semibold">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-semibold text-white mb-1">{tier.name}</h3>
                <p className="text-slate-400 text-sm">{tier.description}</p>
              </div>

              <div className="mb-8">
                <span className="text-4xl font-extrabold text-white">{tier.price}</span>
                <span className="text-slate-400 text-sm ml-1">{tier.period}</span>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm">
                    <svg className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-slate-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${
                  tier.highlighted
                    ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white hover:from-cyan-500 hover:to-teal-500 hover:shadow-lg hover:shadow-cyan-500/25 hover:-translate-y-0.5'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white hover:-translate-y-0.5'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { useInView, useCountUp } from '../hooks';

const stats = [
  { label: 'Links Shortened', value: 2400000, suffix: 'M+', display: '2.4' },
  { label: 'Clicks Tracked', value: 890000000, suffix: 'B+', display: '8.9' },
  { label: 'Happy Customers', value: 52000, suffix: 'K+', display: '52' },
  { label: 'Uptime SLA', value: 99, suffix: '.99%', display: '99' },
];

export default function Stats() {
  const { ref, isInView } = useInView(0.2);

  return (
    <section id="stats" className="relative py-24 sm:py-32" ref={ref}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-950/10 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-slide-up' : 'opacity-0'}`}>
          <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase">By the Numbers</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            Trusted by <span className="gradient-text">millions</span> worldwide
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Join thousands of businesses and creators who use LinkShrink to power their link management.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} isInView={isInView} />
          ))}
        </div>

        {/* Logos / Social Proof */}
        <div className={`mt-16 text-center ${isInView ? 'animate-slide-up stagger-5' : 'opacity-0'}`}>
          <p className="text-slate-500 text-sm mb-8 uppercase tracking-wider">Trusted by teams at</p>
          <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 opacity-40">
            {['Stripe', 'Vercel', 'Linear', 'Notion', 'Figma', 'Slack'].map((company) => (
              <span key={company} className="text-lg sm:text-xl font-bold text-slate-400">
                {company}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ stat, index, isInView }: { stat: typeof stats[0]; index: number; isInView: boolean }) {
  const count = useCountUp(parseInt(stat.display), 2000, isInView);

  return (
    <div
      className={`glass-card rounded-2xl p-8 text-center ${isInView ? 'animate-slide-up' : 'opacity-0'}`}
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <div className="text-4xl sm:text-5xl font-extrabold gradient-text mb-2">
        {stat.display.includes('.') ? (
          <>
            {count > 0 ? (count / 10).toFixed(1) : '0'}
            {stat.suffix}
          </>
        ) : (
          <>
            {count}
            {stat.suffix}
          </>
        )}
      </div>
      <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
    </div>
  );
}

const services = [
  {
    icon: "✍️",
    title: "Founder & Executive Content",
    description: "Scroll-stopping posts that build authority and generate pipeline.",
  },
  {
    icon: "🤝",
    title: "Customer & Community Marketing",
    description: "Turn your users into influencers with incentive-driven user generated content.",
  },
  {
    icon: "📈",
    title: "Company Page Growth",
    description: "Earn ranking in the LinkedIn algorithm and build an engaged audience.",
  },
  {
    icon: "📋",
    title: "Case Studies & Playbooks",
    description: "Turn your customers into your most powerful marketers.",
  },
  {
    icon: "🎬",
    title: "Video Production",
    description: "Get access to my network of writers, designers and editors.",
  },
  {
    icon: "📧",
    title: "Lifecycle Email",
    description: "Drive upsells with email campaigns that hit different.",
  },
  {
    icon: "⚡",
    title: "Special Projects",
    description: "Looking for a consultant or webinar host? Let's fractionalize.",
  },
]

export default function Services() {
  return (
    <section id="services" className="py-24 px-4">
      <div className="max-w-5xl mx-auto">

        <div className="text-center mb-14">
          <p className="text-purple-400 text-sm uppercase tracking-widest mb-3">Services</p>
          <h2 className="text-4xl font-bold">How can I help <span className="text-purple-400">you?</span></h2>
          <p className="mt-4 text-white/40 max-w-lg mx-auto">
            From ghostwriting to video production. My network of creatives will produce scroll stopping content for your brand.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((s) => (
            <div key={s.title} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
              <span className="text-3xl mb-4 block">{s.icon}</span>
              <h3 className="text-white font-semibold mb-2">{s.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

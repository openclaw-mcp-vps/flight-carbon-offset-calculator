export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-6 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <div className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6">
          For Airline Pilots & Aviation Teams
        </div>
        <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
          Calculate & Track Carbon Offsets<br />for Every Flight You Fly
        </h1>
        <p className="text-[#8b949e] text-lg mb-8 max-w-xl mx-auto">
          Input your routes, aircraft type, and distance. Get precise CO2 emissions data and track your offset progress over time — built specifically for professional pilots.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-lg"
        >
          Start Tracking — $15/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Cancel anytime. No contracts.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-6 mb-20 text-center">
        {[
          { icon: '✈️', title: 'Route Calculator', desc: 'Enter origin, destination, and aircraft to get instant CO2 figures' },
          { icon: '📊', title: 'Flight Dashboard', desc: 'Track emissions across all your flights with monthly analytics' },
          { icon: '🌱', title: 'Offset Tracking', desc: 'Log offsets and see your net carbon footprint in real time' },
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="text-white font-semibold mb-2">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <div className="text-[#58a6ff] font-semibold mb-2">Professional</div>
          <div className="text-5xl font-bold text-white mb-1">$15</div>
          <div className="text-[#8b949e] mb-6">/month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited flight entries',
              'CO2 calculation engine',
              'Monthly & yearly analytics',
              'Offset logging & tracking',
              'Export reports (PDF/CSV)',
              'Priority support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-[#c9d1d9] text-sm">
                <span className="text-[#58a6ff]">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'How is CO2 calculated?',
              a: 'We use ICAO and DEFRA emission factors based on aircraft type, route distance, and seat class. Results align with industry-standard environmental reporting.'
            },
            {
              q: 'Can I use this for company compliance reporting?',
              a: 'Yes. The dashboard supports team accounts and generates exportable reports suitable for environmental compliance and ESG disclosures.'
            },
            {
              q: 'What aircraft types are supported?',
              a: 'We cover all major commercial aircraft including narrow-body (A320, B737), wide-body (A380, B777), and regional jets. New types are added regularly.'
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="text-white font-semibold mb-2">{item.q}</h3>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-sm">
        © {new Date().getFullYear()} Flight Carbon Offset Calculator. All rights reserved.
      </footer>
    </main>
  )
}

export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6">
          Healthcare AI
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-5">
          Predict and prevent patient no-shows with SMS
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          NoShow Guard analyzes patient history to score no-show risk, then automatically sends targeted SMS reminders and reschedule options — before the slot is wasted.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start for $19 / mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No contracts. Cancel anytime.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { stat: "38%", label: "Average no-show rate in primary care" },
            { stat: "~$200", label: "Revenue lost per missed appointment" },
            { stat: "60%+", label: "Reduction in no-shows with targeted SMS" }
          ].map(({ stat, label }) => (
            <div key={stat} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-3xl font-extrabold text-[#58a6ff]">{stat}</p>
              <p className="text-sm text-[#8b949e] mt-1">{label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
          {[
            { title: "ML Risk Scoring", desc: "Scores each patient 0–100 based on appointment history, demographics, and lead time." },
            { title: "Automated SMS", desc: "Twilio-powered reminders fire at the right time with a one-tap reschedule link." },
            { title: "CSV / API Import", desc: "Bring in patient data from any practice management system in minutes." },
            { title: "Dashboard & Reports", desc: "Track show rates, revenue recovered, and SMS campaign performance in real time." }
          ].map(({ title, desc }) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <h3 className="font-semibold text-white mb-1">{title}</h3>
              <p className="text-sm text-[#8b949e]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff]/40 rounded-2xl p-8 text-center">
          <p className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Pro Practice</p>
          <p className="text-5xl font-extrabold text-white mb-1">$19</p>
          <p className="text-[#8b949e] text-sm mb-6">per month</p>
          <ul className="text-sm text-[#c9d1d9] space-y-2 mb-8 text-left">
            {[
              "Unlimited patients",
              "ML no-show risk scores",
              "Automated SMS reminders",
              "CSV & API import",
              "Real-time dashboard",
              "Email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors"
          >
            Get started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-5">
          {[
            {
              q: "How does the no-show prediction work?",
              a: "We train a gradient-boosted model on your historical appointment data — factoring in lead time, patient age, appointment type, prior no-shows, and more — to produce a 0–100 risk score for every upcoming slot."
            },
            {
              q: "Do I need a Twilio account?",
              a: "Yes. You connect your own Twilio credentials so SMS costs go directly to you at Twilio's rates. There are no hidden per-message fees from us."
            },
            {
              q: "Can I import from my existing practice management software?",
              a: "Yes. We support CSV upload and a REST API. Connectors for Athenahealth, Kareo, and Jane App are on the roadmap."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="font-semibold text-white mb-2">{q}</p>
              <p className="text-sm text-[#8b949e]">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-xs text-[#8b949e] pb-10">
        &copy; {new Date().getFullYear()} NoShow Guard. All rights reserved.
      </footer>
    </main>
  );
}

import Link from "next/link";

const features = [
  { title: "Fast Lookups", desc: "Sub-100ms responses for any English word. Definitions, phonetics, and more.", icon: "⚡" },
  { title: "Rich Data", desc: "Etymology, phonetics with audio, synonyms, antonyms, and usage examples.", icon: "📚" },
  { title: "Simple API Keys", desc: "Generate keys in seconds. Authenticate with a single header.", icon: "🔑" },
  { title: "Usage Dashboard", desc: "Track your API usage in real-time. Monitor daily limits and history.", icon: "📊" },
];

const tiers = [
  { name: "Free", price: "$0", period: "/forever", features: ["50 lookups/day", "1 API key", "Community support"], cta: "Get Started", highlight: false },
  { name: "Starter", price: "$9", period: "/month", features: ["2,000 lookups/day", "3 API keys", "Email support", "Priority queue"], cta: "Start Trial", highlight: true },
  { name: "Pro", price: "$29", period: "/month", features: ["Unlimited lookups", "10 API keys", "Priority support", "SLA guarantee", "Batch endpoints"], cta: "Go Pro", highlight: false },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 py-24 text-center">
        <div className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 text-sm mb-6 border border-indigo-500/20">
          Now in public beta
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-white via-indigo-200 to-violet-300 bg-clip-text text-transparent">
          Dictionary & Word<br />Intelligence API
        </h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          Definitions, phonetics, etymology, and synonyms via a simple REST API. Built for developers, agents, and content platforms.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/sign-up" className="bg-indigo-600 hover:bg-indigo-500 px-6 py-3 rounded-lg font-medium transition">
            Get Started Free
          </Link>
          <Link href="/docs" className="border border-gray-700 hover:border-gray-500 px-6 py-3 rounded-lg font-medium transition">
            View Docs →
          </Link>
        </div>
        {/* Code example */}
        <div className="mt-16 max-w-2xl mx-auto text-left bg-gray-900 rounded-xl border border-gray-800 p-6 overflow-x-auto">
          <div className="text-sm text-gray-500 mb-2">Try it</div>
          <pre className="text-sm">
            <code className="text-gray-300">
{`curl -H "X-API-Key: sd_your_key_here" \\
  https://snapdict.vercel.app/api/v1/word/serendipity`}
            </code>
          </pre>
          <pre className="text-sm mt-4">
            <code className="text-indigo-300">
{`{
  "data": {
    "word": "serendipity",
    "phonetic": "/ˌsɛɹ.ən.ˈdɪp.ə.ti/",
    "meanings": [{ "partOfSpeech": "noun", ... }],
    "synonyms": ["luck", "fortune", "chance"]
  },
  "usage": { "remaining": 49, "limit": 50 }
}`}
            </code>
          </pre>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Everything you need</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-indigo-500/30 transition">
              <div className="text-3xl mb-4">{f.icon}</div>
              <h3 className="text-lg font-semibold mb-2">{f.title}</h3>
              <p className="text-sm text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">Simple, transparent pricing</h2>
        <p className="text-gray-400 text-center mb-12">Start free, upgrade when you need more.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {tiers.map((t) => (
            <div key={t.name} className={`rounded-xl p-8 border ${t.highlight ? 'border-indigo-500 bg-indigo-500/5' : 'border-gray-800 bg-gray-900'}`}>
              <h3 className="text-lg font-semibold mb-2">{t.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">{t.price}</span>
                <span className="text-gray-400">{t.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                    <span className="text-indigo-400">✓</span> {f}
                  </li>
                ))}
              </ul>
              <Link href="/sign-up" className={`block text-center py-2.5 rounded-lg font-medium transition ${t.highlight ? 'bg-indigo-600 hover:bg-indigo-500' : 'border border-gray-700 hover:border-gray-500'}`}>
                {t.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 mt-20">
        <div className="max-w-6xl mx-auto px-4 py-8 flex justify-between items-center text-sm text-gray-500">
          <span>© 2026 SnapDict. All rights reserved.</span>
          <div className="flex gap-6">
            <Link href="/docs" className="hover:text-white transition">Docs</Link>
            <Link href="/#pricing" className="hover:text-white transition">Pricing</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

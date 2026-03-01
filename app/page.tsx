import Link from "next/link";

const S = {
  page: { background: '#030712', minHeight: '100vh', color: '#f1f5f9', fontFamily: 'Inter, system-ui, sans-serif' } as React.CSSProperties,
  section: { maxWidth: 1100, margin: '0 auto', padding: '80px 32px' } as React.CSSProperties,
  badge: { display: 'inline-block', padding: '4px 14px', borderRadius: 999, background: 'rgba(99,102,241,0.12)', color: '#a5b4fc', fontSize: 13, border: '1px solid rgba(99,102,241,0.25)', marginBottom: 24 } as React.CSSProperties,
  h1: { fontSize: 52, fontWeight: 700, lineHeight: 1.15, margin: '0 0 20px', color: '#ffffff' } as React.CSSProperties,
  lead: { fontSize: 19, color: '#94a3b8', maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.65 } as React.CSSProperties,
  btnPrimary: { display: 'inline-block', background: '#4f46e5', color: '#ffffff', padding: '12px 28px', borderRadius: 8, fontWeight: 600, fontSize: 15, textDecoration: 'none' } as React.CSSProperties,
  btnSecondary: { display: 'inline-block', border: '1px solid #334155', color: '#e2e8f0', padding: '12px 28px', borderRadius: 8, fontWeight: 600, fontSize: 15, textDecoration: 'none' } as React.CSSProperties,
  codeBox: { background: '#0f172a', border: '1px solid #1e293b', borderRadius: 10, padding: '24px', marginTop: 48, maxWidth: 640, margin: '48px auto 0', textAlign: 'left' } as React.CSSProperties,
  codeLabel: { fontSize: 12, color: '#475569', marginBottom: 8 } as React.CSSProperties,
  pre: { fontSize: 13, fontFamily: 'ui-monospace, monospace', whiteSpace: 'pre', overflowX: 'auto', margin: 0, lineHeight: 1.6 } as React.CSSProperties,
  sectionTitle: { fontSize: 30, fontWeight: 700, color: '#ffffff', marginBottom: 12, textAlign: 'center' } as React.CSSProperties,
  sectionSub: { fontSize: 15, color: '#64748b', textAlign: 'center', marginBottom: 48 } as React.CSSProperties,
  grid4: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20 } as React.CSSProperties,
  card: { background: '#0f172a', border: '1px solid #1e293b', borderRadius: 10, padding: '24px' } as React.CSSProperties,
  cardIcon: { fontSize: 28, marginBottom: 12 } as React.CSSProperties,
  cardTitle: { fontSize: 16, fontWeight: 700, color: '#ffffff', marginBottom: 6 } as React.CSSProperties,
  cardDesc: { fontSize: 14, color: '#64748b', lineHeight: 1.55 } as React.CSSProperties,
  grid3: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 } as React.CSSProperties,
  tierCard: { background: '#0f172a', border: '1px solid #1e293b', borderRadius: 10, padding: '28px' } as React.CSSProperties,
  tierCardHL: { background: '#1e1b4b', border: '1px solid #4f46e5', borderRadius: 10, padding: '28px' } as React.CSSProperties,
  tierName: { fontSize: 16, fontWeight: 600, color: '#e2e8f0', marginBottom: 8 } as React.CSSProperties,
  tierPrice: { fontSize: 40, fontWeight: 700, color: '#ffffff', marginBottom: 4 } as React.CSSProperties,
  tierPeriod: { fontSize: 14, color: '#64748b' } as React.CSSProperties,
  tierFeature: { fontSize: 14, color: '#94a3b8', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 } as React.CSSProperties,
  check: { color: '#818cf8', fontSize: 14, flexShrink: 0 } as React.CSSProperties,
  divider: { borderTop: '1px solid #1e293b', margin: '80px 0 0' } as React.CSSProperties,
  footer: { maxWidth: 1100, margin: '0 auto', padding: '24px 32px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, color: '#475569' } as React.CSSProperties,
};

export default function Home() {
  return (
    <div style={S.page}>
      {/* Hero */}
      <div style={{ ...S.section, textAlign: 'center' }}>
        <div style={S.badge}>Now in public beta</div>
        <h1 style={S.h1}>Dictionary & Word<br />Intelligence API</h1>
        <p style={S.lead}>
          Definitions, phonetics, etymology, and synonyms via a simple REST API.<br />Built for developers, agents, and content platforms.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Link href="/sign-up" style={S.btnPrimary}>Get Started Free</Link>
          <Link href="/docs" style={S.btnSecondary}>View Docs →</Link>
        </div>
        <div style={S.codeBox}>
          <div style={S.codeLabel}>Try it</div>
          <pre style={{ ...S.pre, color: '#94a3b8' }}>{`curl -H "X-API-Key: sd_your_key_here" \\
  https://snapdict-eta.vercel.app/api/v1/word/serendipity`}</pre>
          <pre style={{ ...S.pre, color: '#a5b4fc', marginTop: 16 }}>{`{
  "data": {
    "word": "serendipity",
    "phonetic": "/ˌsɛɹ.ən.ˈdɪp.ə.ti/",
    "meanings": [{ "partOfSpeech": "noun", ... }],
    "synonyms": ["luck", "fortune", "chance"]
  },
  "usage": { "remaining": 49, "limit": 50 }
}`}</pre>
        </div>
      </div>

      {/* Features */}
      <div style={S.section}>
        <div style={S.sectionTitle as React.CSSProperties}>Everything you need</div>
        <div style={S.sectionSub as React.CSSProperties}>Simple API, rich data, no surprises.</div>
        <div style={S.grid4}>
          {[
            { icon: '⚡', title: 'Fast Lookups', desc: 'Sub-100ms responses for any English word. Definitions, phonetics, and more.' },
            { icon: '📚', title: 'Rich Data', desc: 'Etymology, phonetics with audio, synonyms, antonyms, and usage examples.' },
            { icon: '🔑', title: 'Simple API Keys', desc: 'Generate keys in seconds. Authenticate with a single header.' },
            { icon: '📊', title: 'Usage Dashboard', desc: 'Track your API usage in real-time. Monitor daily limits and history.' },
          ].map(f => (
            <div key={f.title} style={S.card}>
              <div style={S.cardIcon}>{f.icon}</div>
              <div style={S.cardTitle}>{f.title}</div>
              <div style={S.cardDesc}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div style={{ ...S.section, paddingTop: 0 }}>
        <div style={S.sectionTitle as React.CSSProperties}>Simple, transparent pricing</div>
        <div style={S.sectionSub as React.CSSProperties}>Start free, upgrade when you need more.</div>
        <div style={S.grid3}>
          {[
            { name: 'Free', price: '$0', period: '/forever', features: ['50 lookups/day', '1 API key', 'Community support'], cta: 'Get Started', highlight: false },
            { name: 'Starter', price: '$9', period: '/month', features: ['2,000 lookups/day', '3 API keys', 'Email support', 'Priority queue'], cta: 'Start Trial', highlight: true },
            { name: 'Pro', price: '$29', period: '/month', features: ['Unlimited lookups', '10 API keys', 'Priority support', 'SLA guarantee', 'Batch endpoints'], cta: 'Go Pro', highlight: false },
          ].map(t => (
            <div key={t.name} style={t.highlight ? S.tierCardHL : S.tierCard}>
              <div style={S.tierName}>{t.name}</div>
              <div style={S.tierPrice}>{t.price}<span style={S.tierPeriod}>{t.period}</span></div>
              <div style={{ margin: '20px 0' }}>
                {t.features.map(f => (
                  <div key={f} style={S.tierFeature}><span style={S.check}>✓</span>{f}</div>
                ))}
              </div>
              <Link href="/sign-up" style={{ ...S.btnPrimary, display: 'block', textAlign: 'center', background: t.highlight ? '#4f46e5' : 'transparent', border: t.highlight ? 'none' : '1px solid #334155' }}>{t.cta}</Link>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div style={S.divider} />
      <div style={S.footer}>
        <span>© 2026 SnapDict. All rights reserved.</span>
        <div style={{ display: 'flex', gap: 24 }}>
          <Link href="/docs" style={{ color: '#475569', textDecoration: 'none' }}>Docs</Link>
          <Link href="/#pricing" style={{ color: '#475569', textDecoration: 'none' }}>Pricing</Link>
        </div>
      </div>
    </div>
  );
}

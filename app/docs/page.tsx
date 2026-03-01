export default function DocsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">API Documentation</h1>
      <p className="text-gray-400 mb-10">Everything you need to integrate SnapDict into your application.</p>

      {/* Auth */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4 text-indigo-400">Authentication</h2>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <p className="text-sm text-gray-300 mb-4">
            All API requests require an API key passed via the <code className="bg-gray-800 px-2 py-0.5 rounded text-indigo-300">X-API-Key</code> header.
          </p>
          <pre className="bg-gray-800 rounded-lg p-4 text-sm overflow-x-auto">
            <code className="text-gray-300">{`curl -H "X-API-Key: sd_your_key_here" \\
  https://snapdict.vercel.app/api/v1/word/hello`}</code>
          </pre>
          <p className="text-xs text-gray-500 mt-3">Get your API key from the <a href="/dashboard" className="text-indigo-400 hover:underline">Dashboard</a>.</p>
        </div>
      </section>

      {/* Base URL */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4 text-indigo-400">Base URL</h2>
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6">
          <code className="text-lg font-mono text-indigo-300">https://snapdict.vercel.app/api/v1</code>
        </div>
      </section>

      {/* Endpoints */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-6 text-indigo-400">Endpoints</h2>

        {/* Word lookup */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-green-500/20 text-green-400 text-xs font-mono px-2 py-1 rounded">GET</span>
            <code className="font-mono text-sm">/api/v1/word/{"{word}"}</code>
          </div>
          <p className="text-sm text-gray-300 mb-4">Get full word data including definitions, phonetics, etymology, and synonyms.</p>
          <h4 className="text-sm font-semibold text-gray-400 mb-2">Example Response</h4>
          <pre className="bg-gray-800 rounded-lg p-4 text-sm overflow-x-auto">
            <code className="text-gray-300">{`{
  "data": {
    "word": "hello",
    "phonetic": "/həˈloʊ/",
    "phonetics": [
      { "text": "/həˈloʊ/", "audio": "https://..." }
    ],
    "meanings": [
      {
        "partOfSpeech": "noun",
        "definitions": [
          {
            "definition": "A greeting used when meeting someone.",
            "example": "Hello! How are you?"
          }
        ]
      }
    ],
    "synonyms": ["hi", "hey", "greetings"],
    "sourceUrls": ["https://en.wiktionary.org/wiki/hello"]
  },
  "error": null,
  "usage": { "remaining": 49, "limit": 50 }
}`}</code>
          </pre>
        </div>

        {/* Definition only */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-green-500/20 text-green-400 text-xs font-mono px-2 py-1 rounded">GET</span>
            <code className="font-mono text-sm">/api/v1/word/{"{word}"}/definition</code>
          </div>
          <p className="text-sm text-gray-300 mb-4">Get only the definitions for a word.</p>
          <pre className="bg-gray-800 rounded-lg p-4 text-sm overflow-x-auto">
            <code className="text-gray-300">{`{
  "data": {
    "word": "hello",
    "definitions": [
      {
        "partOfSpeech": "noun",
        "definitions": ["A greeting used when meeting someone."]
      }
    ]
  },
  "error": null,
  "usage": { "remaining": 48, "limit": 50 }
}`}</code>
          </pre>
        </div>

        {/* Synonyms */}
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-green-500/20 text-green-400 text-xs font-mono px-2 py-1 rounded">GET</span>
            <code className="font-mono text-sm">/api/v1/word/{"{word}"}/synonyms</code>
          </div>
          <p className="text-sm text-gray-300 mb-4">Get only the synonyms for a word.</p>
          <pre className="bg-gray-800 rounded-lg p-4 text-sm overflow-x-auto">
            <code className="text-gray-300">{`{
  "data": {
    "word": "hello",
    "synonyms": ["hi", "hey", "greetings", "salutations"]
  },
  "error": null,
  "usage": { "remaining": 47, "limit": 50 }
}`}</code>
          </pre>
        </div>
      </section>

      {/* Errors */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4 text-indigo-400">Error Codes</h2>
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left p-4 text-gray-400">Status</th>
                <th className="text-left p-4 text-gray-400">Meaning</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              <tr><td className="p-4 font-mono">401</td><td className="p-4 text-gray-300">Invalid or missing API key</td></tr>
              <tr><td className="p-4 font-mono">404</td><td className="p-4 text-gray-300">Word not found</td></tr>
              <tr><td className="p-4 font-mono">429</td><td className="p-4 text-gray-300">Daily rate limit exceeded</td></tr>
              <tr><td className="p-4 font-mono">500</td><td className="p-4 text-gray-300">Internal server error</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Rate Limits */}
      <section className="mb-12">
        <h2 className="text-xl font-semibold mb-4 text-indigo-400">Rate Limits</h2>
        <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-800">
                <th className="text-left p-4 text-gray-400">Plan</th>
                <th className="text-left p-4 text-gray-400">Daily Limit</th>
                <th className="text-left p-4 text-gray-400">API Keys</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              <tr><td className="p-4">Free</td><td className="p-4 text-gray-300">50 / day</td><td className="p-4 text-gray-300">1</td></tr>
              <tr><td className="p-4">Starter</td><td className="p-4 text-gray-300">2,000 / day</td><td className="p-4 text-gray-300">3</td></tr>
              <tr><td className="p-4">Pro</td><td className="p-4 text-gray-300">Unlimited</td><td className="p-4 text-gray-300">10</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

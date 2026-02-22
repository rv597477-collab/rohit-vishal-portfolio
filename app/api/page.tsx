'use client';
import { useState } from 'react';

const methods = ['GET', 'POST', 'PUT', 'DELETE'] as const;

const sampleResponses: Record<string, Record<string, unknown>> = {
  'GET': {
    '/api/user/profile': { id: 1, name: 'Rohit Vishal', role: 'Systems Engineer', location: 'Gujarat, India', status: 'active' },
    '/api/projects': { total: 20, projects: [{ id: 1, name: 'Analytics Dashboard', status: 'live' }, { id: 2, name: 'AI Bot Network', status: 'live' }, { id: 3, name: 'Payment Gateway', status: 'live' }] },
    '/api/skills': { languages: { javascript: 95, typescript: 90, python: 88, go: 80, rust: 70, php: 85 } },
    '/api/stats': { projects: 20, clients: 15, years: 3, delivery_rate: '100%' },
  },
  'POST': {
    '/api/contact': { success: true, message: 'Message received. Will respond within 24 hours.', ticket_id: 'RV-2025-0847' },
    '/api/projects/new': { success: true, project: { id: 21, name: 'New Project', status: 'initialized', created_at: new Date().toISOString() } },
  },
  'PUT': {
    '/api/user/update': { success: true, updated: { name: 'Rohit Vishal', bio: 'Updated bio', timestamp: new Date().toISOString() } },
    '/api/project/1': { success: true, project: { id: 1, name: 'Analytics Dashboard v2', status: 'updated' } },
  },
  'DELETE': {
    '/api/session': { success: true, message: 'Session terminated.', session_id: 'sess_abc123' },
    '/api/cache/clear': { success: true, message: 'Cache cleared.', entries_removed: 1247 },
  },
};

const methodColors: Record<string, string> = {
  GET: 'text-green',
  POST: 'text-cyan',
  PUT: 'text-yellow-400',
  DELETE: 'text-red-400',
};

const methodBgs: Record<string, string> = {
  GET: 'bg-green/10 border-green/20',
  POST: 'bg-cyan/10 border-cyan/20',
  PUT: 'bg-yellow-400/10 border-yellow-400/20',
  DELETE: 'bg-red-400/10 border-red-400/20',
};

export default function APIPage() {
  const [method, setMethod] = useState<typeof methods[number]>('GET');
  const [endpoint, setEndpoint] = useState('/api/user/profile');
  const [response, setResponse] = useState<string | null>(null);
  const [status, setStatus] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [time, setTime] = useState<number | null>(null);

  const handleSend = () => {
    setLoading(true);
    setResponse(null);
    const start = Date.now();

    setTimeout(() => {
      const methodResponses = sampleResponses[method];
      const resp = methodResponses?.[endpoint];

      if (resp) {
        setResponse(JSON.stringify(resp, null, 2));
        setStatus(200);
      } else {
        setResponse(JSON.stringify({ error: 'Endpoint not found', status: 404, message: `No handler for ${method} ${endpoint}` }, null, 2));
        setStatus(404);
      }
      setTime(Date.now() - start + Math.floor(Math.random() * 50) + 20);
      setLoading(false);
    }, 500 + Math.random() * 500);
  };

  const suggestions = Object.keys(sampleResponses[method] || {});

  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <span className="text-cyan text-xs tracking-[0.3em] uppercase font-mono">Interactive</span>
          <h1 className="mt-3 text-4xl md:text-5xl font-extrabold gradient-text" style={{ fontFamily: 'Syne, sans-serif' }}>
            API Playground
          </h1>
          <p className="mt-4 text-foreground/50 max-w-2xl text-sm leading-relaxed">
            Test API endpoints with different HTTP methods. Explore the simulated API responses.
          </p>
        </div>

        {/* Method tabs */}
        <div className="flex gap-2 mb-6">
          {methods.map((m) => (
            <button
              key={m}
              onClick={() => { setMethod(m); setResponse(null); setEndpoint(Object.keys(sampleResponses[m] || {})[0] || ''); }}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all duration-300 border ${
                method === m ? methodBgs[m] + ' ' + methodColors[m] : 'glass text-foreground/40'
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* Endpoint Input */}
        <div className="flex gap-3 mb-4">
          <div className={`px-3 py-3 rounded-lg text-sm font-bold ${methodBgs[method]} ${methodColors[method]} border flex-shrink-0`}>
            {method}
          </div>
          <input
            type="text"
            value={endpoint}
            onChange={(e) => setEndpoint(e.target.value)}
            className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-foreground font-mono focus:outline-none focus:border-cyan/50 transition-colors duration-300"
            placeholder="/api/endpoint"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-cyan to-violet text-background font-semibold text-sm hover:shadow-lg hover:shadow-cyan/25 transition-all duration-300 disabled:opacity-50"
          >
            {loading ? 'Sending...' : 'Send'}
          </button>
        </div>

        {/* Suggestions */}
        <div className="flex gap-2 mb-8 flex-wrap">
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setEndpoint(s)}
              className="text-xs px-3 py-1.5 rounded-full glass text-foreground/40 hover:text-cyan transition-colors duration-300 font-mono"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Response */}
        <div className="glass rounded-xl overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
            <span className="text-xs text-foreground/30 font-mono">Response</span>
            <div className="flex items-center gap-4">
              {status && (
                <span className={`text-xs font-mono font-bold ${status === 200 ? 'text-green' : 'text-red-400'}`}>
                  Status: {status}
                </span>
              )}
              {time && (
                <span className="text-xs text-foreground/30 font-mono">{time}ms</span>
              )}
            </div>
          </div>
          <div className="p-6 bg-[#0a0a0f] min-h-[300px]">
            {loading ? (
              <div className="flex items-center gap-2 text-cyan text-sm">
                <div className="w-4 h-4 border-2 border-cyan border-t-transparent rounded-full animate-spin" />
                Sending request...
              </div>
            ) : response ? (
              <pre className="text-sm text-foreground/80 font-mono overflow-x-auto">
                <code>{response.split('\n').map((line, i) => (
                  <div key={i}>
                    {line.replace(/"([^"]+)":/g, (_, key) => `"<span class="text-cyan">${key}</span>":`)
                         .replace(/: "([^"]+)"/g, (_, val) => `: "<span class="text-green">${val}</span>"`)
                         .replace(/: (\d+)/g, (_, num) => `: <span class="text-violet">${num}</span>`)
                         .replace(/: (true|false)/g, (_, bool) => `: <span class="text-yellow-400">${bool}</span>`)
                         .split(/(<span[^>]*>[^<]*<\/span>)/)
                         .map((part, j) => {
                           if (part.startsWith('<span')) {
                             const classMatch = part.match(/class="([^"]+)"/);
                             const textMatch = part.match(/>([^<]+)</);
                             return <span key={j} className={classMatch?.[1]}>{textMatch?.[1]}</span>;
                           }
                           return part;
                         })}
                  </div>
                ))}</code>
              </pre>
            ) : (
              <div className="text-foreground/20 text-sm">
                Send a request to see the response...
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

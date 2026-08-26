'use client';
import { useState } from 'react';

const EXAMPLE = {
  before: '"The lessee shall indemnify the lessor against any and all liabilities arising from tenant\'s breach of the covenants herein."',
  after: '"If you break the lease rules, you have to cover the landlord\'s costs."',
};

export default function Home() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return setError('Please enter some text.');

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/simplify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ documentText: text }),
      });

      if (!res.ok) throw new Error('Failed to process document.');
      setResult(await res.json());
    } catch (err) {
      setError('System error: The AI service is currently unavailable. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex-1 w-full">
      <div className="max-w-2xl mx-auto px-6 pt-16 pb-24">

        {/* ---------------- Hero: the thesis ---------------- */}
        <header className="mb-14 animate-rise-in">
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-teal mb-4 flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-teal" />
            Plain-language translator
          </p>

          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-[1.08] text-ink mb-6">
            Say it in{' '}
            <span className="highlighter-mark">plain English.</span>
          </h1>

          <p className="text-ink-soft text-base sm:text-lg leading-relaxed max-w-lg mb-8">
            Paste dense legal or medical text below. PlainSpeak rewrites it at a
            6th-grade reading level, so anyone can understand what they&rsquo;re
            agreeing to.
          </p>

          {/* Live before/after demo — the signature moment */}
          <div className="relative rounded-lg border border-rule bg-paper-raised px-5 py-4 shadow-[var(--shadow-card)] overflow-hidden">
            <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 items-baseline">
              <span className="font-mono text-[11px] uppercase tracking-wide text-ink-soft/70">Before</span>
              <p className="font-display italic text-ink-soft text-sm leading-snug">
                {EXAMPLE.before}
              </p>
              <span className="font-mono text-[11px] uppercase tracking-wide text-teal">After</span>
              <p className="text-ink text-sm leading-snug">
                <span className="highlighter-mark">{EXAMPLE.after}</span>
              </p>
            </div>
            <div className="sweep-rule mt-4 h-px w-full bg-rule" style={{ animationDelay: '0.3s' }} />
          </div>
        </header>

        {/* ---------------- Form ---------------- */}
        <form
          onSubmit={handleSubmit}
          className="mb-10 animate-rise-in"
          style={{ animationDelay: '0.1s' }}
        >
          <label htmlFor="docText" className="block font-mono text-xs uppercase tracking-wide text-ink-soft mb-2">
            Your document
          </label>
          <div className="group relative rounded-lg bg-paper-raised border border-rule shadow-[var(--shadow-card)] transition-colors focus-within:border-teal">
            <textarea
              id="docText"
              className="w-full p-5 bg-transparent rounded-lg outline-none resize-y text-ink placeholder:text-ink-soft/50 leading-relaxed"
              rows={6}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste legal or medical text here…"
              aria-invalid={!!error}
            />
          </div>

          {error && (
            <p
              className="mt-3 text-coral text-sm flex items-center gap-2 animate-rise-in"
              role="alert"
            >
              <span className="inline-flex w-4 h-4 rounded-full bg-coral-soft text-coral items-center justify-center text-[10px] font-bold">!</span>
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            aria-live="polite"
            className="mt-5 relative inline-flex items-center gap-3 bg-ink text-paper px-6 py-3 rounded-md font-medium
                       transition-all duration-200 hover:bg-teal hover:-translate-y-0.5 hover:shadow-lg
                       active:translate-y-0 disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:bg-ink
                       focus-visible:outline-offset-4"
          >
            {loading ? (
              <>
                <span className="font-mono text-sm">Decoding jargon</span>
                <span className="flex gap-1" aria-hidden="true">
                  <span className="w-1.5 h-1.5 rounded-full bg-highlighter animate-bounce [animation-delay:-0.3s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-highlighter animate-bounce [animation-delay:-0.15s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-highlighter animate-bounce" />
                </span>
              </>
            ) : (
              <>
                Simplify document
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">→</span>
              </>
            )}
          </button>
        </form>

        {/* ---------------- Results ---------------- */}
        {result && (
          <section
            aria-label="Results"
            className="relative rounded-lg border border-rule bg-paper-raised p-7 shadow-[var(--shadow-card)] animate-rise-in"
          >
            <div className="sweep-rule absolute top-0 left-0 h-1 w-full bg-highlighter rounded-t-lg" />

            <p className="font-mono text-[11px] uppercase tracking-wide text-teal mb-1">Summary</p>
            <h2 className="font-display text-xl font-semibold text-ink mb-3">
              What this means
            </h2>
            <p className="text-ink leading-relaxed mb-7">
              <span className="highlighter-mark">{result.summary}</span>
            </p>

            <p className="font-mono text-[11px] uppercase tracking-wide text-teal mb-3">Key points</p>
            <ul className="space-y-3">
              {result.keyPoints?.map((pt: string, i: number) => (
                <li
                  key={i}
                  className="flex gap-3 text-ink leading-relaxed animate-rise-in"
                  style={{ animationDelay: `${0.08 * i}s` }}
                >
                  <span className="mt-1.5 shrink-0 w-2 h-2 rounded-full bg-teal" aria-hidden="true" />
                  {pt}
                </li>
              ))}
            </ul>
          </section>
        )}

        {!result && !loading && (
          <p className="text-center text-ink-soft/60 text-sm font-mono">
            Your plain-English version will appear here.
          </p>
        )}
      </div>
    </main>
  );
}

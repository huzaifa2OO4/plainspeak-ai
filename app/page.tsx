'use client';
import { useState } from 'react';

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
    <main className="flex-1 w-full flex flex-col items-center px-6 py-16 sm:py-24">
      <div className="w-full max-w-2xl">

        {/* ---------------- Heading ---------------- */}
        <div className="text-center mb-10 animate-rise-in">
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full bg-teal-soft">
            <span className="w-1.5 h-1.5 rounded-full bg-teal" />
            <span className="font-mono text-[11px] uppercase tracking-wide text-teal">AI powered</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight text-ink mb-3">
            PlainSpeak AI
          </h1>
          <p className="text-ink-soft text-base sm:text-lg leading-relaxed max-w-md mx-auto">
            Paste dense legal or medical text. Get it back in clear, plain English.
          </p>
        </div>

        {/* ---------------- Input ---------------- */}
        <form
          onSubmit={handleSubmit}
          className="animate-rise-in"
          style={{ animationDelay: '0.08s' }}
        >
          <div className="rounded-2xl bg-paper-raised border border-rule shadow-[var(--shadow-card)] transition-colors focus-within:border-teal overflow-hidden">
            <label htmlFor="docText" className="sr-only">Document text</label>
            <textarea
              id="docText"
              className="w-full p-5 bg-transparent outline-none resize-none text-ink placeholder:text-ink-soft/50 leading-relaxed"
              rows={6}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your text here…"
              aria-invalid={!!error}
            />
            <div className="flex items-center justify-between px-5 py-3 border-t border-rule">
              <span className="font-mono text-xs text-ink-soft/60">
                {text.length > 0 ? `${text.length.toLocaleString()} characters` : 'Ready when you are'}
              </span>
              <button
                type="submit"
                disabled={loading}
                aria-live="polite"
                className={`btn-primary relative overflow-hidden inline-flex items-center gap-2 text-paper px-5 py-2.5 rounded-full text-sm font-medium
                           disabled:opacity-70 disabled:cursor-not-allowed
                           ${loading ? 'is-loading' : ''}`}
              >
                {loading && <span className="btn-shimmer" aria-hidden="true" />}
                {loading ? (
                  <>
                    <span className="spinner" aria-hidden="true" />
                    <span>Simplifying…</span>
                  </>
                ) : (
                  <>
                    <span>Simplify</span>
                    <span aria-hidden="true">→</span>
                  </>
                )}
              </button>
            </div>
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
        </form>

        {/* ---------------- Output ---------------- */}
        {result && (
          <section
            aria-label="Results"
            className="mt-8 rounded-2xl border border-rule bg-paper-raised p-7 shadow-[var(--shadow-card)] animate-rise-in"
          >
            <p className="font-mono text-[11px] uppercase tracking-wide text-teal mb-2">Summary</p>
            <p className="text-ink leading-relaxed mb-7 text-lg">
              {result.summary}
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
      </div>
    </main>
  );
                }

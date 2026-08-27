'use client';
import { useEffect, useState } from 'react';

const DEMO_PAIRS = [
  {
    jargon: 'The lessee shall indemnify the lessor against any and all liabilities arising hereunder.',
    plain: 'The renter has to cover any costs if something goes wrong.',
  },
  {
    jargon: 'Patient presents with idiopathic paroxysmal tachycardia, otherwise asymptomatic.',
    plain: "The patient's heart randomly races, but they feel fine otherwise.",
  },
  {
    jargon: 'Failure to remit payment within the stipulated timeframe shall constitute default.',
    plain: "If you don't pay on time, you've broken the agreement.",
  },
];

export default function Home() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [demoIndex, setDemoIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setDemoIndex((i) => (i + 1) % DEMO_PAIRS.length);
    }, 4200);
    return () => clearInterval(id);
  }, []);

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

  const demo = DEMO_PAIRS[demoIndex];

  return (
    <main className="flex-1">
      {/* ---------- Header ---------- */}
      <header className="max-w-3xl mx-auto px-6 pt-10 pb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="pulse-dot" aria-hidden="true" />
          <span className="font-mono-label text-xs tracking-widest text-[var(--text-muted)] uppercase">
            PlainSpeak AI
          </span>
        </div>
        <span className="font-mono-label text-xs text-[var(--text-muted)]">
          jargon → plain english
        </span>
      </header>

      {/* ---------- Hero ---------- */}
      <section className="max-w-3xl mx-auto px-6 pt-6 pb-14">
        <h1 className="font-display text-[2.75rem] leading-[1.05] sm:text-6xl sm:leading-[1.03] font-semibold reveal-up">
          Dense text, meet its
          <br />
          <span className="marker">plain-spoken twin</span>.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-[var(--text-muted)] reveal-up stagger-1">
          Paste contracts, consent forms, or clinical notes. Get back a summary
          a sixth grader could follow — no legal or medical degree required.
        </p>

        {/* Live decode demo */}
        <div className="mt-10 reveal-up stagger-2">
          <div className="rounded-2xl border border-[var(--ink-line)] bg-[var(--ink-soft)]/60 p-5 sm:p-6">
            <p
              key={`j-${demoIndex}`}
              className="font-mono-label text-sm sm:text-[0.95rem] text-[var(--text-muted)] demo-fade-enter"
            >
              {demo.jargon}
            </p>
            <div className="my-3 flex items-center gap-3">
              <span className="h-px flex-1 bg-[var(--ink-line)]" />
              <span className="text-xs font-mono-label text-[var(--teal)]">becomes</span>
              <span className="h-px flex-1 bg-[var(--ink-line)]" />
            </div>
            <p
              key={`p-${demoIndex}`}
              className="text-base sm:text-lg text-[var(--text)] demo-fade-enter"
            >
              {demo.plain}
            </p>
          </div>
        </div>
      </section>

      {/* ---------- Form ---------- */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <form onSubmit={handleSubmit} className="paper-card p-6 sm:p-8 reveal-up stagger-3">
          <label htmlFor="docText" className="block font-display text-xl font-medium mb-3">
            Paste your document
          </label>
          <textarea
            id="docText"
            className="textarea-field w-full p-4 rounded-xl mb-4 text-[var(--text-on-paper)] placeholder:text-black/35"
            rows={7}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste legal or medical text here…"
            aria-invalid={!!error}
          />

          {error && (
            <p
              className="error-banner text-[var(--coral)] mb-4 px-4 py-3 rounded-lg text-sm"
              role="alert"
            >
              {error}
            </p>
          )}

          <div className="flex items-center gap-4">
            <button
              type="submit"
              disabled={loading}
              className="btn-primary px-7 py-3"
              aria-live="polite"
            >
              {loading ? 'Translating…' : 'Simplify document'}
            </button>
            {loading && (
              <span className="loading-track h-1.5 flex-1 rounded-full max-w-[10rem]" />
            )}
          </div>
        </form>
      </section>

      {/* ---------- Results ---------- */}
      {result && (
        <section
          aria-label="Results"
          className="max-w-3xl mx-auto px-6 pb-24 -mt-4"
        >
          <div className="paper-card p-6 sm:p-8 reveal-up">
            <span className="font-mono-label text-xs tracking-widest uppercase text-[var(--teal)]">
              Translated
            </span>
            <h2 className="font-display text-2xl font-semibold mt-2 mb-3">Summary</h2>
            <p className="mb-6 leading-relaxed text-[var(--text-on-paper)]/90">
              {result.summary}
            </p>

            {result.keyPoints?.length > 0 && (
              <>
                <h2 className="font-display text-2xl font-semibold mb-4">Key points</h2>
                <ul className="space-y-3">
                  {result.keyPoints.map((pt: string, i: number) => (
                    <li
                      key={i}
                      className="keypoint stagger-1"
                      style={{ animationDelay: `${0.08 * i}s` }}
                    >
                      {pt}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </section>
      )}

      <footer className="max-w-3xl mx-auto px-6 pb-10">
        <p className="font-mono-label text-xs text-[var(--text-muted)]">
          plainspeak — clarity, on demand.
        </p>
      </footer>
    </main>
  );
}

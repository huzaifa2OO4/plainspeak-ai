"use client";

import { useState } from "react";

interface SimplifyResult {
  summary: string;
  keyPoints?: string[];
}

export default function Home() {
  const [text, setText] = useState("");
  const [result, setResult] = useState<SimplifyResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!text.trim()) {
      setError("Please enter some text first.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch("/api/simplify", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          documentText: text,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to process document.");
      }

      const data: SimplifyResult = await res.json();
      setResult(data);
    } catch {
      setError(
        "The AI service is currently unavailable. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const wordCount = text.trim()
    ? text.trim().split(/\s+/).filter(Boolean).length
    : 0;

  return (
    <main className="site-shell">
      {/* Navigation */}
      <header className="navbar">
        <div className="nav-inner">
          <div className="brand">
            <div className="brand-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>

            <div>
              <div className="brand-name">PlainSpeak</div>
              <div className="brand-subtitle">AI</div>
            </div>
          </div>

          <div className="nav-pill">
            <span className="status-dot" />
            AI clarity engine
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="eyebrow">
          <span className="eyebrow-line" />
          <span>AI-powered clarity</span>
          <span className="eyebrow-line" />
        </div>

        <h1 className="hero-title">
          PlainSpeak <span className="hero-highlight">AI</span>
        </h1>

        <p className="hero-description">
          Paste complex jargon below to translate it into{" "}
          <strong>plain 6th-grade English.</strong>
        </p>
      </section>

      {/* Input */}
      <section className="workspace-section">
        <div className="workspace-heading">
          <div>
            <div className="section-kicker">01 / INPUT</div>
            <h2>Make it simple.</h2>
          </div>

          <p>
            Paste contracts, reports, consent forms,
            <br className="desktop-break" />
            or anything difficult to understand.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="workspace">
          <div className="workspace-toolbar">
            <div className="toolbar-left">
              <span className="toolbar-icon">✦</span>
              <span>Document</span>
            </div>

            <div className="toolbar-right">
              <span>{wordCount} words</span>
              <span className="toolbar-divider" />
              <span>{text.length} characters</span>
            </div>
          </div>

          <textarea
            id="docText"
            value={text}
            onChange={(e) => {
              setText(e.target.value);

              if (error) {
                setError("");
              }
            }}
            className="main-textarea"
            placeholder="Paste your complex legal, medical, or technical text here..."
            aria-label="Text to simplify"
            aria-invalid={Boolean(error)}
          />

          <div className="workspace-bottom">
            <div className="input-hint">
              <span className="keyboard-key">⌘</span>
              <span>Paste your text</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="simplify-button"
            >
              {loading ? (
                <>
                  <span className="button-spinner" />
                  Simplifying...
                </>
              ) : (
                <>
                  Simplify
                  <span className="button-arrow">→</span>
                </>
              )}
            </button>
          </div>

          {loading && (
            <div className="progress-bar" aria-hidden="true">
              <div className="progress-glow" />
            </div>
          )}

          {error && (
            <div className="error-message" role="alert">
              <span className="error-icon">!</span>
              <span>{error}</span>
            </div>
          )}
        </form>

        <div className="trust-row">
          <div>
            <span className="trust-icon">✦</span>
            AI-powered
          </div>

          <div>
            <span className="trust-icon">◌</span>
            Clear & concise
          </div>

          <div>
            <span className="trust-icon">↗</span>
            Results in seconds
          </div>
        </div>
      </section>

      {/* Results */}
      {result && (
        <section className="results-section" aria-label="Simplified result">
          <div className="results-heading">
            <div>
              <div className="section-kicker">02 / RESULT</div>
              <h2>Here&apos;s what it means.</h2>
            </div>

            <div className="result-badge">
              <span className="result-check">✓</span>
              Simplified
            </div>
          </div>

          <div className="result-card">
            <div className="result-card-top">
              <span className="result-label">PLAIN ENGLISH</span>
              <span className="result-spark">✦</span>
            </div>

            <p className="summary">{result.summary}</p>

            {result.keyPoints && result.keyPoints.length > 0 && (
              <div className="key-points">
                <div className="key-points-title">
                  <span />
                  Key points
                </div>

                <div className="points-list">
                  {result.keyPoints.map((point, index) => (
                    <div key={index} className="point">
                      <span className="point-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="result-note">
            <span>ⓘ</span>
            <span>
              PlainSpeak simplifies language for easier understanding.
              Always verify important legal or medical decisions with a
              qualified professional.
            </span>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-brand">
          <div className="footer-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          <span>PlainSpeak AI</span>
        </div>

        <span className="footer-copy">
          Making complicated things easier to understand.
        </span>

        <span className="footer-year">© 2026</span>
      </footer>
    </main>
  );
}

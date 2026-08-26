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
    <main className="max-w-2xl mx-auto p-6 font-sans">
      <h1 className="text-3xl font-bold mb-2">PlainSpeak AI</h1>
      <p className="mb-6 text-gray-700">Paste complex jargon below to translate it into plain 6th-grade English.</p>
      
      <form onSubmit={handleSubmit} className="mb-8">
        <label htmlFor="docText" className="sr-only">Document Text</label>
        <textarea
          id="docText"
          className="w-full p-4 border rounded shadow-sm mb-4 focus:ring-2 focus:ring-blue-500 text-black"
          rows={6}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste legal or medical text here..."
          aria-invalid={!!error}
        />
        {error && <p className="text-red-600 mb-4" role="alert">{error}</p>}
        <button 
          type="submit" 
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
          aria-live="polite"
        >
          {loading ? 'Translating...' : 'Simplify Document'}
        </button>
      </form>

      {result && (
        <section aria-label="Results" className="bg-gray-50 p-6 rounded border">
          <h2 className="text-xl font-semibold mb-2">Summary</h2>
          <p className="mb-4 text-black">{result.summary}</p>
          <h2 className="text-xl font-semibold mb-2">Key Points</h2>
          <ul className="list-disc pl-5 text-black">
            {result.keyPoints?.map((pt: string, i: number) => <li key={i}>{pt}</li>)}
          </ul>
        </section>
      )}
    </main>
  );
}
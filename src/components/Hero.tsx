import { useState } from 'react';
import { createShortenedLink, isValidUrl, formatUrl } from '../utils';
import type { ShortenedLink } from '../types';

interface HeroProps {
  onLinkCreated: (link: ShortenedLink) => void;
}

export default function Hero({ onLinkCreated }: HeroProps) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<ShortenedLink | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);

    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    if (!isValidUrl(url)) {
      setError('Please enter a valid URL');
      return;
    }

    setLoading(true);
    await new Promise(r => setTimeout(r, 800));

    const link = await createShortenedLink(formatUrl(url));
    setResult(link);
    setLoading(false);
    setUrl('');
    onLinkCreated(link);
  };

  const copyToClipboard = async () => {
    if (result) {
      await navigator.clipboard.writeText(`https://${result.shortUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 grid-bg overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        {/* Badge */}
        <div className="animate-slide-up inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-cyan-400 mb-8">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          Now with AI-powered link analytics
        </div>

        {/* Heading */}
        <h1 className="animate-slide-up stagger-1 text-4xl sm:text-5xl md:text-7xl font-extrabold leading-tight mb-6">
          Shorten Links.
          <br />
          <span className="gradient-text animate-gradient">Amplify Reach.</span>
        </h1>

        <p className="animate-slide-up stagger-2 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          Transform long URLs into powerful, trackable links. Get real-time analytics,
          custom domains, and QR codes — all in one beautiful dashboard.
        </p>

        {/* URL Input */}
        <form onSubmit={handleSubmit} className="animate-slide-up stagger-3 max-w-2xl mx-auto mb-6">
          <div className="relative flex items-center glass rounded-2xl p-2 hover:border-cyan-500/50 transition-colors focus-within:border-cyan-500/50 focus-within:shadow-lg focus-within:shadow-cyan-500/10">
            <svg className="w-5 h-5 text-slate-500 ml-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
            </svg>
            <input
              type="text"
              placeholder="Paste your long URL here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="flex-1 bg-transparent px-4 py-3 text-white placeholder-slate-500 outline-none text-sm sm:text-base"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-teal-600 text-white font-semibold text-sm sm:text-base hover:from-cyan-500 hover:to-teal-500 transition-all hover:shadow-lg hover:shadow-cyan-500/25 disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
            >
              {loading ? (
                <svg className="w-5 h-5 animate-spin" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              ) : (
                'Shrink It!'
              )}
            </button>
          </div>
          {error && (
            <p className="mt-3 text-red-400 text-sm animate-slide-up">{error}</p>
          )}
        </form>

        {/* Result */}
        {result && (
          <div className="animate-slide-up max-w-2xl mx-auto glass rounded-2xl p-6 mb-8">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              {result.qrDataUrl && (
                <img
                  src={result.qrDataUrl}
                  alt="QR Code"
                  className="w-24 h-24 rounded-lg"
                />
              )}
              <div className="flex-1 text-left">
                <p className="text-slate-400 text-xs mb-1 truncate">
                  {result.originalUrl}
                </p>
                <div className="flex items-center gap-2">
                  <a
                    href="#"
                    className="text-cyan-400 font-semibold text-lg hover:text-cyan-300 transition-colors"
                  >
                    https://{result.shortUrl}
                  </a>
                  <button
                    onClick={copyToClipboard}
                    className="px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-400 text-xs font-medium hover:bg-cyan-500/20 transition-colors"
                  >
                    {copied ? '✓ Copied!' : 'Copy'}
                  </button>
                </div>
                <p className="text-slate-500 text-xs mt-1">
                  {result.clicks} clicks so far • Created just now
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Trust indicators */}
        <div className="animate-slide-up stagger-4 flex flex-wrap items-center justify-center gap-6 text-slate-500 text-sm">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            No credit card required
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            1,000 free links/month
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            256-bit encryption
          </div>
        </div>
      </div>
    </section>
  );
}

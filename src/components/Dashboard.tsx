import { useState, useEffect } from 'react';
import type { ShortenedLink } from '../types';
import { getStoredLinks, simulateClicks, storeLinks, deleteLink, timeAgo } from '../utils';
import { useInView } from '../hooks';

interface DashboardProps {
  refreshTrigger: number;
}

export default function Dashboard({ refreshTrigger }: DashboardProps) {
  const [links, setLinks] = useState<ShortenedLink[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { ref, isInView } = useInView(0.1);

  useEffect(() => {
    setLinks(getStoredLinks());
  }, [refreshTrigger]);

  // Simulate clicks every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setLinks(prev => {
        const updated = simulateClicks(prev);
        storeLinks(updated);
        return updated;
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleDelete = (id: string) => {
    setLinks(deleteLink(id));
  };

  const handleCopy = async (shortUrl: string, id: string) => {
    await navigator.clipboard.writeText(`https://${shortUrl}`);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const totalClicks = links.reduce((sum, l) => sum + l.clicks, 0);

  return (
    <section id="dashboard" className="relative py-24 sm:py-32" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-12 ${isInView ? 'animate-slide-up' : 'opacity-0'}`}>
          <span className="text-cyan-400 text-sm font-semibold tracking-wider uppercase">Live Dashboard</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-3 mb-4">
            Your <span className="gradient-text">link command center</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            {links.length > 0
              ? 'Your shortened links are tracked in real-time. Click counts update automatically.'
              : 'Shorten a link above to see it appear here with live analytics.'}
          </p>
        </div>

        {/* Dashboard Card */}
        <div className={`glass rounded-2xl overflow-hidden ${isInView ? 'animate-slide-up stagger-2' : 'opacity-0'}`}>
          {/* Dashboard Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-700/50">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <span className="text-slate-400 text-sm font-medium">LinkShrink Dashboard</span>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <span className="text-slate-400">
                <span className="text-cyan-400 font-semibold">{links.length}</span> links
              </span>
              <span className="text-slate-400">
                <span className="text-teal-400 font-semibold">{totalClicks}</span> total clicks
              </span>
            </div>
          </div>

          {/* Links Table */}
          {links.length === 0 ? (
            <div className="py-20 text-center">
              <div className="text-5xl mb-4">🔗</div>
              <p className="text-slate-400 text-lg">No links yet</p>
              <p className="text-slate-500 text-sm mt-1">
                Paste a URL in the hero section above to get started
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-left text-xs text-slate-500 uppercase tracking-wider border-b border-slate-700/50">
                    <th className="px-6 py-3">Short Link</th>
                    <th className="px-6 py-3 hidden sm:table-cell">Original URL</th>
                    <th className="px-6 py-3">Clicks</th>
                    <th className="px-6 py-3 hidden md:table-cell">QR</th>
                    <th className="px-6 py-3 hidden md:table-cell">Created</th>
                    <th className="px-6 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {links.slice(0, 10).map((link) => (
                    <tr
                      key={link.id}
                      className="border-b border-slate-700/30 hover:bg-slate-800/30 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <span className="text-cyan-400 font-medium text-sm">
                          {link.shortUrl}
                        </span>
                      </td>
                      <td className="px-6 py-4 hidden sm:table-cell">
                        <span className="text-slate-400 text-sm truncate block max-w-[200px]">
                          {link.originalUrl}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full transition-all duration-500"
                              style={{ width: `${Math.min((link.clicks / 100) * 100, 100)}%` }}
                            />
                          </div>
                          <span className="text-white font-semibold text-sm">{link.clicks}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        {link.qrDataUrl && (
                          <img src={link.qrDataUrl} alt="QR" className="w-10 h-10 rounded" />
                        )}
                      </td>
                      <td className="px-6 py-4 hidden md:table-cell">
                        <span className="text-slate-500 text-xs">{timeAgo(link.createdAt)}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleCopy(link.shortUrl, link.id)}
                            className="p-1.5 rounded-lg hover:bg-cyan-500/10 text-slate-400 hover:text-cyan-400 transition-colors"
                            title="Copy link"
                          >
                            {copiedId === link.id ? (
                              <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            ) : (
                              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                              </svg>
                            )}
                          </button>
                          <button
                            onClick={() => handleDelete(link.id)}
                            className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"
                            title="Delete link"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

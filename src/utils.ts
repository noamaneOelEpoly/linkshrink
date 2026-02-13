import type { ShortenedLink } from './types';
import QRCode from 'qrcode';

const STORAGE_KEY = 'linkshrink_links';

export function generateShortCode(): string {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export async function generateQRCode(url: string): Promise<string> {
  try {
    return await QRCode.toDataURL(url, {
      width: 200,
      margin: 2,
      color: {
        dark: '#06b6d4',
        light: '#0f172a',
      },
    });
  } catch {
    return '';
  }
}

export function getStoredLinks(): ShortenedLink[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

export function storeLinks(links: ShortenedLink[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
}

export async function createShortenedLink(originalUrl: string): Promise<ShortenedLink> {
  const shortCode = generateShortCode();
  const shortUrl = `lnk.sh/${shortCode}`;
  const qrDataUrl = await generateQRCode(`https://${shortUrl}`);

  const link: ShortenedLink = {
    id: crypto.randomUUID?.() || Date.now().toString(36) + Math.random().toString(36).slice(2),
    originalUrl,
    shortCode,
    shortUrl,
    createdAt: new Date().toISOString(),
    clicks: Math.floor(Math.random() * 50) + 1,
    qrDataUrl,
  };

  const links = getStoredLinks();
  links.unshift(link);
  storeLinks(links);
  return link;
}

export function simulateClicks(links: ShortenedLink[]): ShortenedLink[] {
  return links.map(link => ({
    ...link,
    clicks: link.clicks + Math.floor(Math.random() * 3),
  }));
}

export function deleteLink(id: string): ShortenedLink[] {
  const links = getStoredLinks().filter(l => l.id !== id);
  storeLinks(links);
  return links;
}

export function isValidUrl(str: string): boolean {
  try {
    const url = new URL(str.startsWith('http') ? str : `https://${str}`);
    return url.hostname.includes('.');
  } catch {
    return false;
  }
}

export function formatUrl(url: string): string {
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    return `https://${url}`;
  }
  return url;
}

export function timeAgo(dateStr: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const seconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  return `${Math.floor(seconds / 86400)}d ago`;
}

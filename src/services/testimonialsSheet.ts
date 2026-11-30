import {
  IMAGES,
  INITIAL_WRITTEN_TESTIMONIALS,
  VIDEO_STORIES,
  VideoStory,
  WrittenTestimonial,
} from '../data/kayaData';
import { INTEGRATIONS } from '../config/integrations';
import { normalizeImageUrl, normalizeSheetCsvUrl, parseCsv } from './estatesSheet';

const AVATAR_STYLES = [
  'bg-primary text-on-primary',
  'bg-secondary text-on-secondary',
  'bg-primary-container text-on-primary-container',
  'bg-secondary-fixed text-on-secondary-fixed',
  'bg-tertiary-container text-on-tertiary',
];

function computeInitials(name: string): string {
  const clean = name
    .replace(/\b(Dr\.|Engr\.|Barrister|Hajia|Mr\.|Mrs\.|Ms\.|Chief)\b/gi, '')
    .trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return (clean || name).slice(0, 2).toUpperCase();
}

function ensureQuotes(text: string): string {
  const trimmed = text.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('“') || trimmed.startsWith('"')) return trimmed;
  return `“${trimmed}”`;
}

function parseCategories(raw: string, isVideo: boolean): string[] {
  const allowed = new Set(['first-time', 'diaspora', 'women', 'multi-plot', 'video']);
  const parsed = (raw || '')
    .toLowerCase()
    .split(/[,;|/]+/)
    .map((c) => c.trim())
    .filter((c) => allowed.has(c));

  if (isVideo && !parsed.includes('video')) {
    parsed.push('video');
  }

  return parsed.length > 0 ? parsed : isVideo ? ['video', 'first-time'] : ['first-time'];
}

export interface SheetTestimonialsPayload {
  written: WrittenTestimonial[];
  videos: VideoStory[];
}

/**
 * Fetches live written and video testimonials from a published Google Sheets CSV
 * configured via `VITE_TESTIMONIALS_SHEET_CSV_URL`. Falls back cleanly to the
 * built-in stories when unconfigured or offline.
 */
export async function fetchTestimonialsFromSheet(): Promise<SheetTestimonialsPayload> {
  const csvUrl = normalizeSheetCsvUrl(INTEGRATIONS.testimonialsSheetCsvUrl);
  if (!csvUrl) {
    return {
      written: INITIAL_WRITTEN_TESTIMONIALS,
      videos: VIDEO_STORIES,
    };
  }

  try {
    const res = await fetch(csvUrl, { cache: 'no-store' });
    if (!res.ok) {
      return { written: INITIAL_WRITTEN_TESTIMONIALS, videos: VIDEO_STORIES };
    }

    const text = await res.text();
    const rows = parseCsv(text);
    if (rows.length < 2) {
      return { written: INITIAL_WRITTEN_TESTIMONIALS, videos: VIDEO_STORIES };
    }

    const headers = rows[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]+/g, '_'));
    const written: WrittenTestimonial[] = [];
    const videos: VideoStory[] = [];

    for (let r = 1; r < rows.length; r++) {
      const cells = rows[r];
      const get = (...keys: string[]): string => {
        for (const key of keys) {
          const idx = headers.indexOf(key);
          if (idx !== -1 && cells[idx] !== undefined && cells[idx] !== '') {
            return cells[idx];
          }
        }
        return '';
      };

      const visibleRaw = get('visible', 'approved', 'active', 'show').toLowerCase();
      if (
        visibleRaw === 'false' ||
        visibleRaw === 'no' ||
        visibleRaw === '0' ||
        visibleRaw === 'hidden'
      ) {
        continue;
      }

      const author = get('author', 'name', 'full_name', 'client_name');
      const body = get('body', 'story', 'summary', 'review', 'message');
      if (!author || !body) continue;

      const typeRaw = get('type', 'format').toLowerCase();
      const isVideo = typeRaw === 'video';
      const titleRaw = get('title', 'quote', 'headline') || body.slice(0, 72);
      const estate = get('estate', 'property') || 'Kaya Verified Estate';
      const location = get('location', 'city', 'residence');
      const badgeOrTag = get('badge_or_tag', 'tag', 'badge', 'title_status');
      const categories = parseCategories(get('categories', 'category'), isVideo);

      if (isVideo) {
        const fallbackImg =
          VIDEO_STORIES[videos.length % VIDEO_STORIES.length]?.image || IMAGES.testimonialVideo1;
        const transcriptRaw = get('transcript', 'highlights');
        const transcript = transcriptRaw
          ? transcriptRaw
              .split('|')
              .map((line) => line.trim())
              .filter(Boolean)
          : [
              `Verified handover for ${author} at ${estate}.`,
              body,
              'Title verification and physical allocation confirmed via Kaya Advisory Desk.',
            ];

        videos.push({
          id: `sheet-video-${r}`,
          estate,
          duration: get('duration') || '3:30 mins',
          badge: badgeOrTag || (location ? `Verified Buyer · ${location}` : 'Verified Landowner'),
          quote: ensureQuotes(titleRaw),
          summary: body,
          author,
          allocated: get('allocated', 'date') || 'Verified Allocation',
          categories,
          image: normalizeImageUrl(get('image_url', 'image', 'thumbnail'), fallbackImg),
          transcript,
        });
      } else {
        const metaParts = [
          get('role', 'buyer_type'),
          location,
          estate,
        ].filter(Boolean);

        written.push({
          id: `sheet-written-${r}`,
          title: ensureQuotes(titleRaw),
          body,
          author,
          initials: computeInitials(author),
          meta: get('meta') || metaParts.join(' · ') || `Verified Client · ${estate}`,
          tag: badgeOrTag || 'Deed Verified',
          categories,
          avatarBg: AVATAR_STYLES[written.length % AVATAR_STYLES.length],
        });
      }
    }

    return {
      written: written.length > 0 ? written : INITIAL_WRITTEN_TESTIMONIALS,
      videos: videos.length > 0 ? videos : VIDEO_STORIES,
    };
  } catch {
    return {
      written: INITIAL_WRITTEN_TESTIMONIALS,
      videos: VIDEO_STORIES,
    };
  }
}

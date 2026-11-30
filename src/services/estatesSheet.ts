import { ESTATES, Estate, IMAGES } from '../data/kayaData';
import { INTEGRATIONS } from '../config/integrations';

/**
 * Normalizes Google Drive share links into direct embeddable image URLs.
 * Supports:
 *  - https://drive.google.com/file/d/<ID>/view?usp=sharing
 *  - https://drive.google.com/open?id=<ID>
 *  - https://drive.google.com/uc?id=<ID>
 * Leaves regular image URLs (https://..., /assets/...) untouched.
 */
export function normalizeImageUrl(raw: string, fallback: string): string {
  const url = (raw || '').trim();
  if (!url) return fallback;

  const fileMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (fileMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${fileMatch[1]}`;
  }

  const idMatch = url.match(/drive\.google\.com\/(?:open|uc)\?[^#]*id=([a-zA-Z0-9_-]+)/);
  if (idMatch?.[1]) {
    return `https://lh3.googleusercontent.com/d/${idMatch[1]}`;
  }

  return url;
}

/**
 * Normalizes either a Google Sheets "Publish to web -> CSV" link or a standard
 * Google Sheets share link into a downloadable CSV URL.
 */
export function normalizeSheetCsvUrl(raw: string): string {
  const url = raw.trim();
  if (!url) return '';
  if (url.includes('output=csv') || url.includes('tqx=out:csv') || url.endsWith('.csv')) {
    return url;
  }
  const sheetIdMatch = url.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
  if (sheetIdMatch?.[1]) {
    const gidMatch = url.match(/gid=(\d+)/);
    const gidParam = gidMatch?.[1] ? `&gid=${gidMatch[1]}` : '';
    return `https://docs.google.com/spreadsheets/d/${sheetIdMatch[1]}/gviz/tq?tqx=out:csv${gidParam}`;
  }
  return url;
}

/**
 * Minimal RFC-4180 CSV parser (handles quoted commas, escaped quotes, and CRLF).
 */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(field.trim());
      field = '';
    } else if (ch === '\r' && next === '\n') {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = '';
      i++;
    } else if (ch === '\n' || ch === '\r') {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = '';
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell.length > 0)) rows.push(row);
  }

  return rows;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseNaira(raw: string, fallback: number): number {
  const cleaned = (raw || '').replace(/[^\d.]/g, '');
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) && parsed > 0 ? Math.round(parsed) : fallback;
}

function inferFilterLocation(
  location: string,
  explicit?: string
): Estate['filterLocation'] {
  const value = (explicit || location || '').toLowerCase();
  if (value.includes('shapati')) return 'shapati';
  if (value.includes('sangotedo')) return 'sangotedo';
  if (value.includes('ibeju')) return 'ibeju-lekki';
  return 'epe';
}

function inferFilterSizes(plotSizesLabel: string, explicit?: string): string[] {
  const source = (explicit || plotSizesLabel || '').toLowerCase();
  const sizes: string[] = [];
  if (source.includes('300')) sizes.push('300sqm');
  if (source.includes('500')) sizes.push('500sqm');
  if (source.includes('bungalow') || source.includes('bed')) sizes.push('bungalow');
  return sizes.length > 0 ? sizes : ['300sqm', '500sqm'];
}

export async function fetchEstatesFromSheet(): Promise<Estate[]> {
  const csvUrl = normalizeSheetCsvUrl(INTEGRATIONS.estatesSheetCsvUrl);
  if (!csvUrl) {
    return ESTATES;
  }

  try {
    const res = await fetch(csvUrl, { cache: 'no-store' });
    if (!res.ok) return ESTATES;

    const text = await res.text();
    const rows = parseCsv(text);
    if (rows.length < 2) return ESTATES;

    const headers = rows[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]+/g, '_'));
    const bySlug = new Map(ESTATES.map((e) => [e.slug, e]));

    const parsedEstates: Estate[] = [];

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

      const visibleRaw = get('visible', 'active', 'show').toLowerCase();
      if (visibleRaw === 'false' || visibleRaw === 'no' || visibleRaw === '0' || visibleRaw === 'hidden') {
        continue;
      }

      const name = get('name', 'estate_name', 'title');
      if (!name) continue;

      const slug = slugify(get('slug', 'id') || name);
      const base = bySlug.get(slug);

      const location = get('location', 'city') || base?.location || 'Lagos, Nigeria';
      const startingPrice = parseNaira(
        get('starting_price', 'starter_price', 'price', 'price_300sqm'),
        base?.startingPrice ?? 5000000
      );
      const executivePrice = parseNaira(
        get('executive_price', 'price_500sqm', 'full_plot_price'),
        base?.executivePrice ?? Math.round(startingPrice * 1.6)
      );
      const badgeText = get('status', 'badge', 'availability') || base?.badgeText || 'Available';
      const badgeTone: Estate['badgeTone'] =
        badgeText.toLowerCase().includes('fast') || badgeText.toLowerCase().includes('limited')
          ? 'gold'
          : 'primary';

      const image = normalizeImageUrl(
        get('image_url', 'image', 'photo', 'cover_image'),
        base?.image || IMAGES.ibileOffer
      );
      const homeImage = normalizeImageUrl(
        get('home_image_url', 'image_url', 'image', 'photo'),
        base?.homeImage || image
      );

      const plotSizesLabel =
        get('plot_sizes', 'plot_size', 'sizes') || base?.plotSizesLabel || '300 sqm / 500 sqm';

      const plotsLeftRaw = get('plots_left', 'available_plots', 'units_left');
      const plotsLeftParsed = Number(plotsLeftRaw.replace(/[^\d]/g, ''));
      const plotsLeft =
        plotsLeftRaw && Number.isFinite(plotsLeftParsed)
          ? plotsLeftParsed
          : base?.plotsLeft ?? 25;

      const galleryUrl1 = normalizeImageUrl(get('gallery_1', 'gallery_image_1'), '');
      const galleryUrl2 = normalizeImageUrl(get('gallery_2', 'gallery_image_2'), '');
      const galleryUrl3 = normalizeImageUrl(get('gallery_3', 'gallery_image_3'), '');

      const customGallery = [
        galleryUrl1 ? { image: galleryUrl1, label: 'Estate Entrance & Layout' } : null,
        galleryUrl2 ? { image: galleryUrl2, label: 'Infrastructure & Access Road' } : null,
        galleryUrl3 ? { image: galleryUrl3, label: 'Dry Land & Beacon Demarcation' } : null,
      ].filter((item): item is { image: string; label: string } => item !== null);

      parsedEstates.push({
        slug,
        name,
        location,
        filterLocation: inferFilterLocation(location, get('filter_location', 'corridor_key')),
        corridor: get('corridor', 'axis') || base?.corridor || location,
        tagline:
          get('tagline', 'description', 'summary') ||
          base?.tagline ||
          'Verified, eco-planned residential estate backed by clean Lagos State documentation and transparent allocation.',
        badgeText,
        badgeTone,
        ecoHighlight: get('eco_highlight', 'eco_feature') || base?.ecoHighlight || 'Solar & Green Belt',
        ecoIcon: base?.ecoIcon || 'eco',
        titleStatus: get('title_status', 'title', 'document') || base?.titleStatus || 'Registered Survey & Freehold',
        startingPrice,
        startingLabel:
          get('starting_label', 'starter_label') ||
          base?.startingLabel ||
          'Starter Plot (300 sqm)',
        executivePrice,
        executiveLabel:
          get('executive_label', 'full_plot_label') ||
          base?.executiveLabel ||
          'Executive Plot (500 sqm)',
        plotSizesLabel,
        filterSizes: inferFilterSizes(plotSizesLabel, get('filter_sizes')),
        plotsLeft,
        surveyPlanNo: get('survey_plan_no', 'survey_no') || base?.surveyPlanNo || 'LS/VERIFIED/2025',
        coordinates: get('coordinates') || base?.coordinates || 'Verified at Alausa Land Registry',
        gpsLabel: get('gps_label', 'gps') || base?.gpsLabel || location,
        handover: get('handover', 'allocation_timeline') || base?.handover || 'Instant Allocation',
        image,
        homeImage,
        gallery:
          customGallery.length > 0
            ? customGallery
            : base?.gallery || [
                { image, label: `${name} Overview` },
                { image: IMAGES.ibileGatehouse, label: 'Security Gatehouse & Perimeter' },
                { image: IMAGES.ibileDryLand, label: '100% Dry Table Land' },
              ],
        mapImage: normalizeImageUrl(get('map_image_url'), base?.mapImage || IMAGES.ibileMap),
        landmarks: base?.landmarks || ESTATES[0].landmarks,
      });
    }

    return parsedEstates.length > 0 ? parsedEstates : ESTATES;
  } catch {
    return ESTATES;
  }
}

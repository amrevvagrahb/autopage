// Google reviews, fetched once at build time from the Places API (New).
// Needs GOOGLE_PLACES_API_KEY in .env.local and a placeId on each branch (src/content/branches/*.json).
// Without them, or if the request fails, the sample reviews in src/data/samples/reviews.json are used.
import { getCollection } from 'astro:content';
import sample from '../data/samples/reviews.json';

export type Review = {
  author: string;
  authorUri?: string; // Google requires a link to the author's profile when provided
  authorPhoto?: string;
  rating: number;
  text: string;
  when?: string; // e.g. "2 weeks ago"
  truncated?: boolean;
};

export type PlaceReviews = {
  branch: string;
  rating: number | null;
  count: number;
  mapsUri: string; // "See all reviews"
  writeUri?: string; // "Write a review"
  reviews: Review[];
};

export type ReviewData = { source: 'google' | 'sample'; places: PlaceReviews[] };

const FIELDS = 'displayName,rating,userRatingCount,reviews,googleMapsUri,googleMapsLinks';

async function fetchPlace(placeId: string, key: string, branch: string): Promise<PlaceReviews> {
  const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`, {
    headers: { 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': FIELDS },
  });
  if (!res.ok) throw new Error(`Places API ${res.status} for ${branch}`);
  const p = await res.json();
  return {
    branch,
    rating: p.rating ?? null,
    count: p.userRatingCount ?? 0,
    mapsUri: p.googleMapsUri,
    writeUri: p.googleMapsLinks?.writeAReviewUri,
    reviews: (p.reviews ?? []).map((r: any) => ({
      author: r.authorAttribution?.displayName ?? 'Google user',
      authorUri: r.authorAttribution?.uri,
      authorPhoto: r.authorAttribution?.photoUri,
      rating: r.rating ?? 0,
      text: r.text?.text ?? r.originalText?.text ?? '',
      when: r.relativePublishTimeDescription,
    })),
  };
}

function sampleData(): ReviewData {
  return {
    source: 'sample',
    places: [
      {
        branch: 'Himayatnagar',
        rating: sample.rating,
        count: sample.userRatingCount,
        mapsUri: sample.googleMapsUri,
        reviews: sample.reviews,
      },
    ],
  };
}

let cached: Promise<ReviewData> | undefined;

export function getReviews(): Promise<ReviewData> {
  cached ??= (async () => {
    const key = import.meta.env.GOOGLE_PLACES_API_KEY;
    const branches = (await getCollection('branches')).filter((b) => b.data.placeId);
    if (!key || branches.length === 0) return sampleData();
    try {
      const places = await Promise.all(branches.map((b) => fetchPlace(b.data.placeId!, key, b.data.area)));
      return { source: 'google', places };
    } catch (err) {
      console.warn(`[reviews] ${(err as Error).message}. Using sample reviews.`);
      return sampleData();
    }
  })();
  return cached;
}

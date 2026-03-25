import { BACKDROP_URL, POSTER_URL, PROFILE_URL } from './resources';

export function getPosterUrl(path: string | null): string {
  return path ? `${POSTER_URL}${path}` : 'assets/no-poster.png';
}

export function getBackdropUrl(path: string | null): string {
  return path ? `${BACKDROP_URL}${path}` : '';
}

export function getProfileUrl(path: string | null): string {
  return path ? `${PROFILE_URL}${path}` : 'assets/no-profile.png';
}

export function formatVoteAverage(vote: number): string {
  return (vote * 10).toFixed(0);
}

export function purnEmptyProperties<T extends object>(
  data: T,
): { [K in keyof T]?: NonNullable<T[K]> } {
  return Object.fromEntries(
    Object.entries(data).filter(([, value]) => value !== '' && value !== null && value !== undefined),
  ) as { [K in keyof T]?: NonNullable<T[K]> };
}

export function getYoutubeTrailer(videos: readonly { key: string; site: string; type: string }[]): string | null {
  const trailer = videos.find(
    (v) => v.site === 'YouTube' && v.type === 'Trailer',
  );
  return trailer ? `https://www.youtube.com/watch?v=${trailer.key}` : null;
}

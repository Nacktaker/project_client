export type MediaType = 'movie' | 'tv';

export interface SearchParams {
  readonly query?: string;
  readonly page?: string;
  readonly type?: MediaType;
}

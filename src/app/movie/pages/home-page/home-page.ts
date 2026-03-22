import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import { SlicePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MediaCard } from '../../components/media-card/media-card';
import { nowPlayingMoviesResource, popularMoviesResource, popularTvResource } from '../../helpers';
import { getBackdropUrl, getPosterUrl } from '../../helpers';

@Component({
  selector: 'app-home-page',
  imports: [MediaCard, RouterLink, SlicePipe],
  templateUrl: './home-page.html',
  styleUrl: './home-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {
  protected readonly nowPlaying = nowPlayingMoviesResource(() => ({})).asReadonly();
  protected readonly popular = popularMoviesResource(() => ({})).asReadonly();
  protected readonly popularTv = popularTvResource(() => ({})).asReadonly();

  protected readonly heroIndex = signal(0);

  protected readonly heroMovie = computed(() => {
    if (!this.nowPlaying.hasValue()) return null;
    return this.nowPlaying.value().results[this.heroIndex()] ?? null;
  });

  protected readonly heroBackdrop = computed(() =>
    getBackdropUrl(this.heroMovie()?.backdrop_path ?? null),
  );

  protected readonly heroPoster = computed(() =>
    getPosterUrl(this.heroMovie()?.poster_path ?? null),
  );

  protected readonly heroRating = computed(() =>
    Math.round((this.heroMovie()?.vote_average ?? 0) * 10),
  );

  protected nextHero(): void {
    const len = this.nowPlaying.value()?.results.length ?? 0;
    this.heroIndex.update((i) => (i + 1) % len);
  }

  protected prevHero(): void {
    const len = this.nowPlaying.value()?.results.length ?? 0;
    this.heroIndex.update((i) => (i - 1 + len) % len);
  }

  protected setHero(index: number): void {
    this.heroIndex.set(index);
  }
}

import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
} from '@angular/core';
import { SlicePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { movieDetailResource, getBackdropUrl, getPosterUrl, getProfileUrl, getYoutubeTrailer } from '../../helpers';

@Component({
  selector: 'app-movie-detail-page',
  imports: [RouterLink, SlicePipe],
  templateUrl: './movie-detail-page.html',
  styleUrl: './movie-detail-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MovieDetailPage {
  private readonly route = inject(ActivatedRoute);

  private readonly id = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('id') ?? undefined)),
  );

  protected readonly resource = movieDetailResource(this.id).asReadonly();

  protected readonly backdropUrl = computed(() =>
    getBackdropUrl(this.resource.value()?.backdrop_path ?? null),
  );

  protected readonly posterUrl = computed(() =>
    getPosterUrl(this.resource.value()?.poster_path ?? null),
  );

  protected readonly rating = computed(() =>
    Math.round((this.resource.value()?.vote_average ?? 0) * 10),
  );

  protected readonly cast = computed(() =>
    this.resource.value()?.credits.cast.slice(0, 10) ?? [],
  );

  protected readonly directors = computed(() =>
    this.resource.value()?.credits.crew.filter((c) => c.job === 'Director') ?? [],
  );

  protected readonly trailerUrl = computed(() => {
    const videos = this.resource.value()?.videos.results ?? [];
    return getYoutubeTrailer(videos);
  });

  protected getProfileUrl = getProfileUrl;
}

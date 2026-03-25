import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { FormField, form } from '@angular/forms/signals';
import { Router, RouterLink } from '@angular/router';
import { MediaCard } from '../../components/media-card/media-card';
import { popularTvResource, topRatedTvResource, purnEmptyProperties } from '../../helpers';

@Component({
  selector: 'app-tv-list-page',
  imports: [MediaCard, FormField, RouterLink],
  templateUrl: './tv-list-page.html',
  styleUrl: './tv-list-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TvListPage {
  readonly page = input<string>();
  readonly tab = input<string>();

  private readonly params = computed(() => ({
    page: this.page() ?? '',
  }));

  protected readonly popularResource = popularTvResource(() =>
    purnEmptyProperties(this.params()),
  ).asReadonly();

  protected readonly topRatedResource = topRatedTvResource(() =>
    purnEmptyProperties(this.params()),
  ).asReadonly();

  protected readonly activeTab = computed(() => this.tab() ?? 'popular');

  protected readonly activeResource = computed(() =>
    this.activeTab() === 'top_rated' ? this.topRatedResource : this.popularResource,
  );

  protected readonly currentPage = computed(() => +(this.page() ?? '1'));

  protected readonly totalPages = computed(() =>
    this.activeResource().hasValue()
      ? this.activeResource().value()!.total_pages
      : 1,
  );

  protected readonly prevPage = computed(() =>
    this.currentPage() > 1 ? this.currentPage() - 1 : null,
  );

  protected readonly nextPage = computed(() =>
    this.currentPage() < this.totalPages() ? this.currentPage() + 1 : null,
  );

  protected readonly filterForm = form(
    linkedSignal(() => ({ tab: this.activeTab() }) as const),
  );

  private readonly router = inject(Router);

  protected onTabChange(tab: string): void {
    void this.router.navigate([], {
      queryParams: purnEmptyProperties({ tab, page: undefined }),
      replaceUrl: true,
    });
  }
}

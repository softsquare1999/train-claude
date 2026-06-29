import { Injectable, signal } from '@angular/core';

/**
 * FavoritesService — stores favorite items (key = menu routePath) in localStorage
 * Shared by the sidebar (favorites tab + star button) and page-header (on-screen star button)
 */
@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private static readonly STORAGE_KEY = 'dad.favorites';

  readonly favorites = signal<string[]>(this.load());

  isFavorite(key: string | undefined | null): boolean {
    return !!key && this.favorites().includes(key);
  }

  toggle(key: string | undefined | null): void {
    if (!key) return;
    const current = this.favorites();
    const next = current.includes(key)
      ? current.filter(k => k !== key)
      : [...current, key];
    this.favorites.set(next);
    this.persist(next);
  }

  private load(): string[] {
    try {
      const raw = localStorage.getItem(FavoritesService.STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  private persist(list: string[]): void {
    try {
      localStorage.setItem(FavoritesService.STORAGE_KEY, JSON.stringify(list));
    } catch {
      /* localStorage unavailable — ignore */
    }
  }
}

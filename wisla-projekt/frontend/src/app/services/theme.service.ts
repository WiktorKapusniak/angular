import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  public readonly isDarkMode = signal(this.loadThemePreference());

  private loadThemePreference(): boolean {
    const saved = localStorage.getItem('theme');

    return saved === 'dark';
  }

  public toggleTheme(): void {
    this.isDarkMode.update((dark) => !dark);
    localStorage.setItem('theme', this.isDarkMode() ? 'dark' : 'light');
    this.applyTheme();
  }

  public initTheme(): void {
    this.applyTheme();
  }

  private applyTheme(): void {
    const html = document.documentElement;
    if (this.isDarkMode()) {
      html.classList.add('dark-mode');
    } else {
      html.classList.remove('dark-mode');
    }
  }
}

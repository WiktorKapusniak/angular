import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
})
export class AppComponent implements OnInit {
  protected readonly title = signal('frontend');
  private themeService = inject(ThemeService);

  public ngOnInit(): void {
    this.themeService.initTheme();
  }
}

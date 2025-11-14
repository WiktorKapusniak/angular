import { Component, signal } from '@angular/core';
import { ClockComponent } from './clock/clock.component';

@Component({
  selector: 'app-root',
  imports: [ClockComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('lab06');
  protected format: '12' | '24' = '24';
  protected isClockVisible: boolean = false;
  protected CreateClock(): void {
    this.isClockVisible = true;
  }
  protected DestroyClock(): void {
    this.isClockVisible = false;
  }
  protected ToggleFormat(): void {
    if (this.format === '12') {
      this.format = '24';
    } else {
      this.format = '12';
    }
  }
}

import { Component, inject, Input, SimpleChanges } from '@angular/core';
import { DatePipe } from '@angular/common';
@Component({
  selector: 'app-clock',
  imports: [],
  templateUrl: './clock.component.html',
  styleUrl: './clock.component.scss',
  providers: [DatePipe],
})
export class ClockComponent {
  @Input({ required: true }) public format!: '12' | '24';
  private datePipe = inject(DatePipe);

  public time?: string = '';
  private date: Date = new Date();
  private intervalId: number | null = null;

  ngOnInit(): void {
    const formatString = this.format === '24' ? 'HH:mm:ss' : 'hh:mm:ss';
    this.date = new Date();
    this.time = this.datePipe.transform(this.date, formatString)?.toString();
    this.start();
  }
  ngOnChanges(changes: SimpleChanges): void {
    if (!changes['firstChange']) {
      const formatString = this.format === '24' ? 'HH:mm:ss' : 'hh:mm:ss';
      this.time = this.datePipe.transform(this.date, formatString)?.toString();
    }
  }

  protected start(): void {
    if (this.intervalId === null) {
      this.date = new Date();
      const formatString = this.format === '24' ? 'HH:mm:ss' : 'hh:mm:ss';
      this.time = this.datePipe.transform(this.date, formatString)?.toString();

      const intervalId = setInterval(() => {
        const formatString = this.format === '24' ? 'HH:mm:ss' : 'hh:mm:ss';
        this.date = new Date();
        this.time = this.datePipe.transform(this.date, formatString)?.toString();
      }, 1000);
      this.intervalId = intervalId;
    }
  }
  ngOnDestroy(): void {
    this.stop();
  }
  protected stop(): void {
    if (this.intervalId !== null) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
}

import { Component, OnInit } from '@angular/core';
import { CurrentUserServiceService } from '../services/current-user-service.service';
import { Subscription, switchMap, timer } from 'rxjs';

@Component({
  selector: 'app-alert',
  imports: [],
  templateUrl: './alert.component.html',
  styleUrl: './alert.component.scss',
})
export class AlertComponent implements OnInit {
  message: string | null = null;
  sub!: Subscription;

  constructor(private CurrentUserServiceService: CurrentUserServiceService) {}
  ngOnInit(): void {
    this.sub = this.CurrentUserServiceService.getAlertObservable()
      .pipe(
        switchMap((msg) => {
          this.message = msg;
          return timer(5000);
        })
      )
      .subscribe(() => {
        this.message = null;
      });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }
}

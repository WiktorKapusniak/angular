import { CurrentUserServiceService } from './../services/current-user-service.service';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { User } from '../interfaces/User';
import { Subscription } from 'rxjs';
@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit, OnDestroy {
  protected user: User = {
    name: '',
    surname: '',
    email: '',
  };
  sub!: Subscription;

  constructor(private CurrentUserServiceService: CurrentUserServiceService) {}

  ngOnInit(): void {
    this.sub = this.CurrentUserServiceService.getUserObservable().subscribe((res) => {
      console.log('navbar user', res);
      this.user = res;
    });
  }
  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }
}

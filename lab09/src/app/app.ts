import { Component, signal } from '@angular/core';
import { RandomNumberComponent } from './random-number/random-number.component';
import { UserListComponent } from './user-list/user-list.component';
import { NavbarComponent } from './navbar/navbar.component';
import { UserFormComponent } from './user-form/user-form.component';
import { AlertComponent } from './alert/alert.component';

@Component({
  selector: 'app-root',
  imports: [
    RandomNumberComponent,
    UserListComponent,
    NavbarComponent,
    UserFormComponent,
    AlertComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('lab09');
}

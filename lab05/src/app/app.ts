import { Component, signal } from '@angular/core';
import { UserFormComponent } from './user-form/user-form.component';
import { UserListComponent } from './user-list/user-list.component';
import { User } from './interfaces/User.interface';

@Component({
  selector: 'app-root',
  imports: [UserFormComponent, UserListComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('lab05');
  protected users: User[] = [];
  protected addUser(user: User): void {
    this.users = [...this.users, user];
  }
  protected deleteUser(index: number): void {
    this.users = this.users.filter((_, i) => i !== index);
  }
}

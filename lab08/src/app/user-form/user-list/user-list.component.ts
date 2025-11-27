import { Component } from '@angular/core';
import { Input } from '@angular/core';
@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent {
  @Input() users: any[] = [];
  removeUser(id: number): void {}
  removeAddress(id: number): void {}
  editUser(id: number): void {}
}

import { Component, EventEmitter, Input, Output } from '@angular/core';
import { User } from '../interfaces/User.interface';
@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent {
  @Input() users: User[] = [];
  @Output() deleteUserIndex = new EventEmitter<number>();
  deleteUser(index: number): void {
    this.deleteUserIndex.emit(index);
  }
}

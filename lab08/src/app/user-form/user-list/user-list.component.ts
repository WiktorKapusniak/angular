import { Component, inject, OnInit, SimpleChange, SimpleChanges } from '@angular/core';
import { Input } from '@angular/core';
import { AddUserService } from '../../services/add-user.service';
@Component({
  selector: 'app-user-list',
  imports: [],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss',
})
export class UserListComponent implements OnInit {
  private AddUserService = inject(AddUserService);
  @Input() listChange: boolean = false;
  protected users: any[] = [];
  removeUser(id: number): void {
    this.users = this.users.filter((user) => user.id !== id);
  }
  removeAddress(id: number): void {}
  editUser(id: number): void {}
  ngOnInit(): void {
    console.log(this.users);
    if (this.users.length === 0) {
      this.users = this.AddUserService.getUsers();
      console.log('test');
    }
  }
  ngOnChanges(changes: SimpleChanges): void {
    //Called before any other lifecycle hook. Use it to inject dependencies, but avoid any serious work here.
    //Add '${implements OnChanges}' to the class.
    if (changes['listChange']) {
      this.users = this.AddUserService.getUsers();
    }
  }
}

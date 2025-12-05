import { CurrentUserServiceService } from './../services/current-user-service.service';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserForm } from './userForm.interface';
import { User } from '../interfaces/User';
@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent implements OnInit {
  constructor(private CurrentUserService: CurrentUserServiceService) {}
  ngOnInit(): void {}
  userForm: FormGroup<UserForm> = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(3)]),
    surname: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
  });
  submit(): void {
    const user: User = this.userForm.value as User;
    this.CurrentUserService.newUser(user);
  }
}

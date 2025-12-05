import { Component, inject } from '@angular/core';
import { UserForm, AddressForm } from './user-form.interface';
import { FormGroup, FormArray, FormControl, Form } from '@angular/forms';
import { ReactiveFormsModule, Validators } from '@angular/forms';
import { v4 as uuidv4 } from 'uuid';
import { UserListComponent } from './user-list/user-list.component';
import { AddUserService } from '../services/add-user.service';
@Component({
  selector: 'app-user-form',
  imports: [ReactiveFormsModule, UserListComponent],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent {
  protected listChange = false;
  private AddUserService = inject(AddUserService);
  userForm: FormGroup<UserForm> = new FormGroup({
    firstName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    lastName: new FormControl('', [Validators.required, Validators.minLength(3)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    addresses: new FormArray<FormGroup<AddressForm>>([]),
  });
  addAddress(): void {
    this.userForm.controls.addresses.push(
      new FormGroup({
        street: new FormControl('', Validators.required),
        city: new FormControl('', Validators.required),
        postalCode: new FormControl('', [
          Validators.required,
          Validators.pattern('[0-9][0-9]-[0-9][0-9][0-9]'),
        ]),
      })
    );
  }
  removeAddress(id: number): void {
    this.userForm.controls.addresses.removeAt(id);
  }
  submit(): void {
    const newPost = {
      id: uuidv4(),
      ...this.userForm.value,
    };

    this.userForm.reset();
    this.userForm.controls.addresses.clear();
    this.listChange = true;
    this.AddUserService.addUser(newPost);
  }
}

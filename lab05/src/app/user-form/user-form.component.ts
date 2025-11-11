import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { User } from '../interfaces/User.interface';
import { UserAddress } from '../interfaces/UserAddress.interface';
import { v4 as uuidv4 } from 'uuid';
import { ValidatorsMessageComponent } from '../validators-message/validators-message.component';
import { FirstLetterDirective } from '../directives/first-letter/first-letter.directive';

@Component({
  selector: 'app-user-form',
  imports: [FormsModule, ValidatorsMessageComponent, FirstLetterDirective],
  templateUrl: './user-form.component.html',
  styleUrl: './user-form.component.scss',
})
export class UserFormComponent {
  @Output() formSubmit = new EventEmitter<User>();
  user: User = {
    id: '',
    imie: '',
    nazwisko: '',
    numerTelefonu: '',
    rokUrodzenia: new Date().getFullYear(),
    address: {} as UserAddress,
  };
  checkYear(year: number): boolean {
    const currentYear = new Date().getFullYear();
    return year <= currentYear && year >= currentYear - 100;
  }

  onSubmit(form: NgForm): void {
    form.value.id = uuidv4();
    this.formSubmit.emit(form.value);
    console.log(form.controls);
    form.resetForm();
  }
}

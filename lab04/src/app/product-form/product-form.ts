import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Alert } from '../alert/alert';

@Component({
  selector: 'app-product-form',
  imports: [FormsModule, Alert],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss',
})
export class ProductForm {
  protected todo: string = '';
  protected todos: string[] = [];
  protected alert: number = 0;
  addTodo(): void {
    if (this.todo === '') {
      this.alert = 1;
    } else if (this.todos.includes(this.todo)) {
      this.alert = 2;
    } else {
      this.todos.push(this.todo);
      this.todo = '';
    }
    console.log(this.todos);
  }
  protected rmAlert(): void {
    this.alert = 0;
  }
}

import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Alert } from '../alert/alert';
import { ProductList } from './product-list/product-list';
interface Todo {
  name: string;
  done: boolean;
}
@Component({
  selector: 'app-product-form',
  imports: [FormsModule, Alert, ProductList],
  templateUrl: './product-form.html',
  styleUrl: './product-form.scss',
})
export class ProductForm {
  protected todo: string = '';
  protected todoList: string[] = [];
  protected todos: Todo[] = [];
  protected test: string = 'test';
  protected alert: number = 0;
  addTodo(): void {
    if (this.todo === '') {
      this.alert = 1;
    } else if (this.todoList.includes(this.todo)) {
      this.alert = 2;
    } else {
      this.todoList.push(this.todo);
      this.todos = [...this.todos, { name: this.todo, done: false }];
      this.todo = '';
    }
    console.log(this.todos);
  }
  protected rmAlert(): void {
    this.alert = 0;
  }
}

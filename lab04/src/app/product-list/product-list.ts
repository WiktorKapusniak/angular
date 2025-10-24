import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-list',
  imports: [FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {
  todo: string = '';
  todos: string[] = [];
  addTodo(): void {
    this.todos.push(this.todo);
    this.todo = '';
    console.log(this.todos);
  }

  rmTodo(index: number): void {
    this.todos.splice(index, 1);
  }
}

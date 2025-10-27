import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Todo {
  name: string;
  done: boolean;
}

@Component({
  selector: 'app-product-list',
  imports: [FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList {
  @Input() todos: Todo[] = [];
  @Output() todosChange = new EventEmitter<object[]>();

  protected removeTodo(index: number): void {
    this.todos = this.todos.filter((_, i) => i !== index);
    this.todosChange.emit(this.todos);
  }
  protected clearList(): void {
    this.todos = [];
    this.todosChange.emit(this.todos);
  }
}

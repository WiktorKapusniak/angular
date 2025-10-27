import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductList } from './product-form/product-list/product-list';
import { ProductForm } from './product-form/product-form';

@Component({
  selector: 'app-root',
  imports: [ProductForm],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('lab04');
}

import { Component, signal } from '@angular/core';
import { PostFormComponent } from './post-form/post-form.component';
import { MiniBlogComponent } from './mini-blog/mini-blog.component';

@Component({
  selector: 'app-root',
  imports: [MiniBlogComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('lab07');
}

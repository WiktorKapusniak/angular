import { Component } from '@angular/core';
import { PostFormComponent } from '../post-form/post-form.component';

@Component({
  selector: 'app-mini-blog',
  imports: [PostFormComponent],
  templateUrl: './mini-blog.component.html',
  styleUrl: './mini-blog.component.scss',
})
export class MiniBlogComponent {
  protected isFormVisible = false;
  protected posts = [];
  protected form() {
    this.isFormVisible = !this.isFormVisible;
  }
  addPost() {}
}

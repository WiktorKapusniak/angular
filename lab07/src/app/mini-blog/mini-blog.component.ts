import { PostService } from './../services/post.service';
import { Component, inject, OnInit } from '@angular/core';
import { PostFormComponent } from '../post-form/post-form.component';
import { Post } from '../interfaces/post.interface';
import { UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-mini-blog',
  imports: [PostFormComponent, UpperCasePipe],
  templateUrl: './mini-blog.component.html',
  styleUrl: './mini-blog.component.scss',
})
export class MiniBlogComponent implements OnInit {
  private PostService = inject(PostService);
  protected isFormVisible = false;
  protected posts: Post[] = [];
  protected form() {
    this.isFormVisible = !this.isFormVisible;
  }
  ngOnInit() {
    this.posts = this.PostService.getPosts();
  }
}

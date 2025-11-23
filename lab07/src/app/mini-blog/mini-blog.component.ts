import { PostService } from './../services/post.service';
import { Component, EventEmitter, inject, OnInit, Output } from '@angular/core';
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
  protected editingPostId: string | null = null;
  protected posts: Post[] = [];
  protected postsPerPage = 3;
  protected currentPage = 1;
  ngOnInit(): void {
    this.refresh();
  }
  protected form() {
    this.isFormVisible = !this.isFormVisible;
  }

  edit(id: string) {
    this.editingPostId = id;
  }

  closeEdit() {
    this.editingPostId = null;
  }

  refresh(): void {
    this.posts = this.PostService.getPosts();
  }
  get paginatedPosts() {
    const start = (this.currentPage - 1) * this.postsPerPage;
    const end = start + this.postsPerPage;
    return this.posts.slice(start, end);
  }

  get totalPages() {
    return Math.ceil(this.posts.length / this.postsPerPage);
  }
}

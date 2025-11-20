import { Injectable } from '@angular/core';
import { Post } from '../interfaces/post.interface';
@Injectable({
  providedIn: 'root',
})
export class PostService {
  private storageKey = 'posts';

  getPosts(): Post[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }
  savePosts(posts: Post[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(posts));
  }
  addPost(post: Post): void {
    const posts = this.getPosts();
    posts.push(post);
    this.savePosts(posts);
  }
}

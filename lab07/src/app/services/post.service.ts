import { Injectable } from '@angular/core';
import { Post } from '../interfaces/post.interface';
import { editPostInterface } from '../interfaces/editPostInterface';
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
  editPost(editedPost: editPostInterface): void {
    const posts = this.getPosts();
    const index = posts.findIndex((post) => post.id === editedPost.id);
    if (index !== -1) {
      posts[index] = {
        ...posts[index],
        title: editedPost.title,
        content: editedPost.content,
        updatedAt: new Date().toISOString(),
      };
      this.savePosts(posts);
    }
  }
}

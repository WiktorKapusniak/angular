import { Injectable } from '@angular/core';
import { UserForm } from '../user-form/user-form.interface';
@Injectable({
  providedIn: 'root',
})
export class AddUserService {
  private storageKey = 'users';
  getUsers(): UserForm[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }
  saveUsers(users: any[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(users));
  }
  addUser(post: any): void {
    const users = this.getUsers();
    users.push(post);
    this.saveUsers(users);
  }
  // deleteUser(surname: number): void {
  //   const users = this.getUsers();
  //   const filteredUsers = users.filter((user) => user.lastName !== surname);
  //   this.saveUsers(filteredUsers);
  // }
  // editPost(editedPost: editPostInterface): void {
  //   const posts = this.getPosts();
  //   const index = posts.findIndex((post) => post.id === editedPost.id);
  //   if (index !== -1) {
  //     posts[index] = {
  //       ...posts[index],
  //       title: editedPost.title,
  //       content: editedPost.content,
  //       updatedAt: new Date().toISOString(),
  //     };
  //     this.savePosts(posts);
  //   }
  // }
}

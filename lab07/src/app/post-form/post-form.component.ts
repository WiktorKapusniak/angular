import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { PostService } from '../services/post.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormInterface } from '../interfaces/formInterface';
import { DatePipe, UpperCasePipe } from '@angular/common';
import { v4 as uuidv4 } from 'uuid';
@Component({
  selector: 'app-post-form',
  imports: [ReactiveFormsModule],
  templateUrl: './post-form.component.html',
  styleUrl: './post-form.component.scss',
  providers: [DatePipe],
})
export class PostFormComponent {
  @Input() kind!: 'post' | 'edit';
  @Input() id?: string;
  @Output() updated = new EventEmitter<void>();
  private DatePipe = inject(DatePipe);
  private postService = inject(PostService);
  postForm = new FormGroup<FormInterface>({
    title: new FormControl('', [Validators.required, Validators.minLength(5)]),
    content: new FormControl('', [Validators.required, Validators.minLength(10)]),
  });
  save(): void {
    // if (this.postForm.invalid) return;

    const newPost = {
      id: uuidv4(),
      title: this.postForm.controls.title.value!,
      content: this.postForm.controls.content.value!,
      createdAt: this.DatePipe.transform(new Date(), 'dd MMMM yyyy, HH:mm')!,
      updatedAt: this.DatePipe.transform(new Date(), 'dd MMMM yyyy, HH:mm')!,
    };

    this.postService.addPost(newPost);

    this.updated.emit();
    this.postForm.reset();
  }
  edit(): void {
    const editedPost = {
      id: this.id!,
      title: this.postForm.controls.title.value!,
      content: this.postForm.controls.content.value!,
    };
    this.postService.editPost(editedPost);
    this.updated.emit();
    this.postForm.reset();
  }
  cancel(): void {
    // this.postService.cancel(form);
  }
}

import { Component, inject } from '@angular/core';
import { PostService } from '../services/post.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormInterface } from '../interfaces/formInterface';
import { DatePipe, UpperCasePipe } from '@angular/common';
@Component({
  selector: 'app-post-form',
  imports: [ReactiveFormsModule],
  templateUrl: './post-form.component.html',
  styleUrl: './post-form.component.scss',
  providers: [DatePipe],
})
export class PostFormComponent {
  private DatePipe = inject(DatePipe);
  private postService = inject(PostService);
  postForm = new FormGroup<FormInterface>({
    title: new FormControl('', [Validators.required, Validators.minLength(5)]),
    content: new FormControl('', [Validators.required, Validators.minLength(10)]),
  });
  save(): void {
    // if (this.postForm.invalid) return;

    const newPost = {
      id: Date.now(),
      title: this.postForm.controls.title.value!,
      content: this.postForm.controls.content.value!,
      createdAt: this.DatePipe.transform(new Date(), 'dd MMMM yyyy, HH:mm')!,
      updatedAt: this.DatePipe.transform(new Date(), 'dd MMMM yyyy, HH:mm')!,
    };

    this.postService.addPost(newPost);

    console.log('Post zapisany:', newPost);

    this.postForm.reset();
  }
  cancel(): void {
    // this.postService.cancel(form);
  }
}

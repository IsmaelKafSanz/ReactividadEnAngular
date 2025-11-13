import { Component, inject, computed } from '@angular/core';
import { PostService } from '../../services/post.service';
import { toSignal } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-child',
  standalone: true,
  imports: [],
  templateUrl: './child.component.html',
  styleUrl: './child.component.css'
})
export class ChildComponent {
  
  private postService = inject(PostService);

  public posts = toSignal(this.postService.getPosts());

  public postCount = computed(() => this.posts()?.length ?? 0);
  
}
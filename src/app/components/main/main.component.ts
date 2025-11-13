import { Component, inject, computed } from '@angular/core'; // 1. Importa computed
import { Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [],
  templateUrl: './main.component.html',
  styleUrl: './main.component.css'
})
export class MainComponent {
  
  private router = inject(Router);
  private postService = inject(PostService);

  public posts = toSignal(this.postService.getPosts());

  public postCount = computed(() => this.posts()?.length ?? 0);

  goToChild(): void {
    this.router.navigate(['/hijo']);
  }
}
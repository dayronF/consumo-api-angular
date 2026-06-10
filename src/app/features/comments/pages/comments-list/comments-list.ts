import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Service } from '../../service/service';
import { ModelModule } from '../../model/model-module';

@Component({
  selector: 'app-comments-list',
  standalone: false,
  templateUrl: './comments-list.html',
  styleUrl: './comments-list.scss',
})
export class CommentsList implements OnInit {

  comments: ModelModule[] = [];
  loading = true;
  error = '';

  constructor(
    private readonly commentService: Service,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.commentService.getAllComments().subscribe({
      next: (comments: ModelModule[]) => {
        this.comments = comments;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'No se pudieron cargar los comentarios.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

}
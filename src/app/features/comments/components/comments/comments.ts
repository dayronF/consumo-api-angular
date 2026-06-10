import { Component, Input } from '@angular/core';
import { ModelModule } from '../../model/model-module';

@Component({
  selector: 'app-comments',
  standalone: false,
  templateUrl: './comments.html',
  styleUrl: './comments.scss',
})
export class Comments {
  
  @Input() comments!: ModelModule;

}

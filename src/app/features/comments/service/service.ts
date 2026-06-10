import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ModelModule } from '../model/model-module';

@Injectable({
  providedIn: 'root',
})
export class Service {
  private API_URL = 'https://jsonplaceholder.typicode.com/comments?_start=0&_limit=10';

  constructor(private http: HttpClient) {}

  getAllComments() {
    return this.http.get<ModelModule[]>(this.API_URL);
  }
}

import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ActivityService {
  static readonly urlActividades = 'http://localhost:3000/activities';

  constructor(private http: HttpClient) {}
}

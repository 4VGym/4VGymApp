import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ActivityTypeService {
  static readonly urlTipos = 'http://localhost:3000/activity-types';

  constructor(private http: HttpClient) {}
}

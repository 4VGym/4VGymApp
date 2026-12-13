import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ActivityTypeModel } from '../models/ActivityType';

@Injectable({
  providedIn: 'root',
})
export class ActivityTypeService {
  static readonly urlTipos = 'http://localhost:3000/activity-types';

  constructor(private http: HttpClient) {}

  listarTipos(): Observable<ActivityTypeModel[]> {
    return this.http.get<ActivityTypeModel[]>(ActivityTypeService.urlTipos);
  }
}

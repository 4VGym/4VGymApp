import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ActivityModel } from '../models/Activity';
import { ActivityNewModel } from '../models/ActivityNew';

@Injectable({
  providedIn: 'root',
})
export class ActivityService {
  static readonly urlActividades = 'http://localhost:3000/activities';

  constructor(private http: HttpClient) {}

  listarActividades(fecha?: string): Observable<ActivityModel[]> {
    const params: Record<string, string> = {};
    if (fecha) {
      params['date'] = fecha.split('-').reverse().join('-');
    }
    return this.http.get<ActivityModel[]>(ActivityService.urlActividades, { params });
  }

  anadirActividad(actividad: ActivityNewModel): Observable<ActivityModel> {
    return this.http.post<ActivityModel>(ActivityService.urlActividades, actividad);
  }

  editarActividad(id: number, actividad: ActivityNewModel): Observable<ActivityModel> {
    return this.http.put<ActivityModel>(`${ActivityService.urlActividades}/${id}`, actividad);
  }

  borrarActividad(id: number): Observable<void> {
    return this.http.delete<void>(`${ActivityService.urlActividades}/${id}`);
  }
}

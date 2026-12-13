import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MonitorModel } from '../models/Monitor';

@Injectable({
  providedIn: 'root',
})
export class MonitorService {
  static readonly urlMonitores = 'http://localhost:3000/monitors';

  constructor(private http: HttpClient) {}

  listarMonitores(): Observable<MonitorModel[]> {
    return this.http.get<MonitorModel[]>(MonitorService.urlMonitores);
  }

  anadirMonitor(monitor: MonitorModel): Observable<MonitorModel> {
    return this.http.post<MonitorModel>(MonitorService.urlMonitores, monitor);
  }

  editarMonitor(id: number, monitor: MonitorModel): Observable<MonitorModel> {
    return this.http.put<MonitorModel>(`${MonitorService.urlMonitores}/${id}`, monitor);
  }

  borrarMonitor(id: number): Observable<void> {
    return this.http.delete<void>(`${MonitorService.urlMonitores}/${id}`);
  }
}

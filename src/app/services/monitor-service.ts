import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MonitorService {
  static readonly urlMonitores = 'http://localhost:3000/monitors';

  constructor(private http: HttpClient) {}
}

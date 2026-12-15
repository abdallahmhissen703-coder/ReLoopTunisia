import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Workshop } from '../model/workshop';

@Injectable({ providedIn: 'root' })
export class WorkshopService {
  private apiUrl = 'http://localhost:8081/api/workshops';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Workshop[]> {
    return this.http.get<Workshop[]>(this.apiUrl);
  }

  getById(id: number): Observable<Workshop> {
    return this.http.get<Workshop>(`${this.apiUrl}/${id}`);
  }

  create(workshop: Workshop): Observable<Workshop> {
    return this.http.post<Workshop>(this.apiUrl, workshop);
  }

  update(id: number, workshop: Workshop): Observable<Workshop> {
    return this.http.put<Workshop>(`${this.apiUrl}/${id}`, workshop);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getTopRated(): Observable<Workshop[]> {
    return this.http.get<Workshop[]>(`${this.apiUrl}/top-rated`);
  }
}

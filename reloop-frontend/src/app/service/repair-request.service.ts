import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RepairRequest } from '../model/repair-request';

@Injectable({ providedIn: 'root' })
export class RepairRequestService {
  private apiUrl = 'http://localhost:8081/api/repair-requests';

  constructor(private http: HttpClient) {}

  getAll(): Observable<RepairRequest[]> {
    return this.http.get<RepairRequest[]>(this.apiUrl);
  }

  getById(id: number): Observable<RepairRequest> {
    return this.http.get<RepairRequest>(`${this.apiUrl}/${id}`);
  }

  create(request: RepairRequest): Observable<RepairRequest> {
    return this.http.post<RepairRequest>(this.apiUrl, request);
  }

  update(id: number, request: RepairRequest): Observable<RepairRequest> {
    return this.http.put<RepairRequest>(`${this.apiUrl}/${id}`, request);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}

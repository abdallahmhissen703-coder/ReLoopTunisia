
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Listing } from '../model/listing';

@Injectable({ providedIn: 'root' })
export class ListingService {

  private apiUrl = 'http://localhost:8081/api/listings';
  private imageApiUrl = 'http://localhost:8081/api/images';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Listing[]> {
    return this.http.get<Listing[]>(this.apiUrl);
  }

  getById(id: number): Observable<Listing> {
    return this.http.get<Listing>(`${this.apiUrl}/${id}`);
  }

  create(listing: Listing): Observable<Listing> {
    return this.http.post<Listing>(this.apiUrl, listing);
  }

  update(id: number, listing: Listing): Observable<Listing> {
    return this.http.put<Listing>(`${this.apiUrl}/${id}`, listing);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  search(categoryName: string, city: string): Observable<Listing[]> {
    return this.http.get<Listing[]>(`${this.apiUrl}/search`, {
      params: { categoryName, city }
    });
  }

  uploadImage(file: File): Observable<{ imageUrl: string }> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<{ imageUrl: string }>(
      this.imageApiUrl,
      formData
    );
  }
}

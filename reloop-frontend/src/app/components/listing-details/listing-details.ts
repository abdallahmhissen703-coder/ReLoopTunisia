
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { Listing } from '../../model/listing';

@Component({
  selector: 'app-listing-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './listing-details.html',
  styleUrl: './listing-details.css'
})
export class ListingDetails implements OnInit {

  listing: Listing | null = null;
  loading = true;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    console.log('ID du produit:', id);

    if (!id || isNaN(id)) {
      this.loading = false;
      this.errorMessage = 'Identifiant du produit invalide.';
      return;
    }

    this.http.get<Listing>(`http://localhost:8081/api/listings/${id}`)
      .subscribe({
        next: (data) => {
          console.log('Produit reçu:', data);

          this.listing = data;
          this.loading = false;

          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error('Erreur:', error);

          this.errorMessage = 'Impossible de charger ce produit.';
          this.loading = false;

          this.cdr.detectChanges();
        }
      });
  }

  getImageUrl(imageUrl?: string | null): string {
    if (!imageUrl) {
      return '';
    }

    return imageUrl.startsWith('http')
      ? imageUrl
      : `http://localhost:8081${imageUrl}`;
  }

  getTypeLabel(type: string): string {
    switch (type) {
      case 'SALE': return 'À vendre';
      case 'DONATION': return 'Don gratuit';
      case 'EXCHANGE': return 'Échange';
      default: return type;
    }
  }
}

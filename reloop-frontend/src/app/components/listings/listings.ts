
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';

import { Listing } from '../../model/listing';
import { ListingService } from '../../service/listing.service';
import { ListingDetailsButton } from '../listing-details-button/listing-details-button';
import { ListingTypePipe } from '../../pipes/listing-type.pipe';

@Component({
  selector: 'app-listings',
  standalone: true,
  imports: [CommonModule, ListingDetailsButton, ListingTypePipe],
  templateUrl: './listings.html',
  styleUrl: './listings.css'
})
export class Listings implements OnInit {

  listings: Listing[] = [];
  private allListings: Listing[] = [];

  searchTerm = '';
  selectedCategory = '';

  loading = true;
  errorMessage = '';
  deleteErrorMessage = '';

  uploadingListingId: number | null = null;
  deletingListingId: number | null = null;

  uploadMessage = '';

  constructor(
    private listingService: ListingService,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.queryParamMap.subscribe(params => {
      this.searchTerm = params.get('search') || '';
      this.selectedCategory = params.get('category') || '';
      this.applyFilters();
    });

    this.loadListings();
  }

  loadListings(): void {
    this.loading = true;
    this.errorMessage = '';

    this.listingService.getAll().subscribe({
      next: (data) => {
        this.allListings = data || [];
        this.applyFilters();
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Erreur lors du chargement:', error);
        this.errorMessage = 'Impossible de charger les produits.';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  applyFilters(): void {
    const term = this.normalize(this.searchTerm);
    const category = this.normalize(this.selectedCategory);

    this.listings = this.allListings.filter(listing => {
      const matchesSearch =
        !term ||
        this.normalize(listing.title).includes(term) ||
        this.normalize(listing.description).includes(term) ||
        this.normalize(listing.city).includes(term) ||
        this.normalize(listing.category?.name).includes(term);

      const matchesCategory =
        !category ||
        this.normalize(listing.category?.name) === category;

      return matchesSearch && matchesCategory;
    });

    this.cdr.markForCheck();
  }

  private normalize(value: string | null | undefined): string {
    return (value || '')
      .trim()
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ');
  }

  openListingDetails(listingId: number): void {
    this.router.navigate(['/listing', listingId]);
  }

  deleteListing(listing: Listing): void {
    if (!listing.id || this.deletingListingId !== null) {
      return;
    }

    const confirmed = window.confirm(
      `Voulez-vous vraiment supprimer "${listing.title}" ?`
    );

    if (!confirmed) {
      return;
    }

    this.deletingListingId = listing.id;
    this.deleteErrorMessage = '';
    this.uploadMessage = '';

    this.listingService.delete(listing.id).subscribe({
      next: () => {
        this.allListings = this.allListings.filter(
          item => item.id !== listing.id
        );

        this.applyFilters();
        this.deletingListingId = null;
        this.uploadMessage = 'Produit supprimé avec succès !';
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Erreur lors de la suppression:', error);
        this.deletingListingId = null;
        this.deleteErrorMessage = 'Impossible de supprimer ce produit.';
        this.cdr.markForCheck();
      }
    });
  }

  getImageUrl(imageUrl?: string): string {
    if (!imageUrl) {
      return '';
    }

    if (imageUrl.startsWith('http')) {
      return imageUrl;
    }

    return 'http://localhost:8081' + imageUrl;
  }

  onImageSelected(event: Event, listing: Listing): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      this.uploadMessage = 'Veuillez sélectionner une image.';
      input.value = '';
      return;
    }

    if (!listing.id) {
      this.uploadMessage = 'Identifiant du produit introuvable.';
      input.value = '';
      return;
    }

    this.uploadingListingId = listing.id;
    this.uploadMessage = '';

    this.listingService.uploadImage(file).subscribe({
      next: (response) => {
        const updatedListing: Listing = {
          ...listing,
          imageUrl: response.imageUrl
        };

        this.listingService.update(listing.id!, updatedListing).subscribe({
          next: (savedListing) => {
            this.allListings = this.allListings.map(item =>
              item.id === savedListing.id ? savedListing : item
            );

            this.applyFilters();

            this.uploadingListingId = null;
            this.uploadMessage = 'Image ajoutée avec succès !';
            input.value = '';
            this.cdr.markForCheck();
          },
          error: (error) => {
            console.error('Erreur lors de la sauvegarde:', error);
            this.uploadingListingId = null;
            this.uploadMessage =
              "L'image a été envoyée, mais le produit n'a pas été mis à jour.";
            input.value = '';
            this.cdr.markForCheck();
          }
        });
      },
      error: (error) => {
        console.error('Erreur lors de l’upload:', error);
        this.uploadingListingId = null;
        this.uploadMessage = "Impossible d'envoyer l'image.";
        input.value = '';
        this.cdr.markForCheck();
      }
    });
  }
}

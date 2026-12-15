
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { ListingService } from '../../service/listing.service';
import { CategoryService } from '../../service/category.service';
import { Listing } from '../../model/listing';
import { Category } from '../../model/category';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {

  listings: Listing[] = [];
  categories: Category[] = [];

  searchTerm = '';
  loading = true;
  errorMessage = '';

  constructor(
    private listingService: ListingService,
    private categoryService: CategoryService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadListings();
    this.loadCategories();
  }

  loadListings(): void {
    this.listingService.getAll().subscribe({
      next: (data) => {
        this.listings = data;
        this.loading = false;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Erreur lors du chargement des produits:', error);
        this.errorMessage = 'Impossible de charger les produits.';
        this.loading = false;
        this.cdr.markForCheck();
      }
    });
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => {
        this.categories = data;
        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Erreur lors du chargement des catégories:', error);
        this.cdr.markForCheck();
      }
    });
  }

  get filteredListings(): Listing[] {
    const term = this.searchTerm.trim().toLowerCase();

    const filtered = !term
      ? this.listings
      : this.listings.filter(listing =>
          (listing.title || '').toLowerCase().includes(term) ||
          (listing.description || '').toLowerCase().includes(term) ||
          (listing.city || '').toLowerCase().includes(term) ||
          (listing.category?.name || '').toLowerCase().includes(term)
        );

    return filtered.slice(0, 6);
  }

  searchProducts(): void {
    const search = this.searchTerm.trim();

    this.router.navigate(['/listings'], {
      queryParams: search ? { search } : {}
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

  getCategoryIcon(name: string): string {
    const category = name.toLowerCase();

    if (category.includes('electronic') || category.includes('électronique')) {
      return '💻';
    }
    if (category.includes('cloth') || category.includes('vêtement')) {
      return '👕';
    }
    if (category.includes('book') || category.includes('livre')) {
      return '📚';
    }
    if (category.includes('furniture') || category.includes('meuble')) {
      return '🪑';
    }
    if (category.includes('sport')) {
      return '⚽';
    }
    if (category.includes('home') || category.includes('maison')) {
      return '🏠';
    }

    return '♻️';
  }

  getListingTypeLabel(type: string): string {
    switch (type) {
      case 'SALE':
        return 'À vendre';
      case 'DONATION':
        return 'Don';
      case 'EXCHANGE':
        return 'Échange';
      default:
        return type;
    }
  }
}

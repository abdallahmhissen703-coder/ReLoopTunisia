
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { of, EMPTY } from 'rxjs';
import {
  map,
  switchMap,
  catchError,
  finalize
} from 'rxjs/operators';

import { ListingService } from '../../service/listing.service';
import { CategoryService } from '../../service/category.service';
import { Category } from '../../model/category';

@Component({
  selector: 'app-listing-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './listing-form.html',
  styleUrl: './listing-form.css'
})
export class ListingForm implements OnInit {

  isEditMode = false;
  loading = false;
  errorMessage = '';
  listingId: number | null = null;

  private readonly currentUserId = 2;

  categories: Category[] = [];
  selectedImage: File | null = null;
  imagePreviewUrl = '';
  currentImageUrl = '';

  listingForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private listingService: ListingService,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.listingForm = this.fb.group({
      title: [
        '',
        [
          Validators.required,
          Validators.minLength(5),
          Validators.maxLength(100),
          Validators.pattern(/\S/)
        ]
      ],
      description: [
        '',
        [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(1000),
          Validators.pattern(/\S/)
        ]
      ],
      price: [
        0,
        [
          Validators.required,
          Validators.min(0)
        ]
      ],
      city: [
        '',
        [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(60),
          Validators.pattern(/\S/)
        ]
      ],
      listingType: ['SALE', Validators.required],
      categoryId: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadCategories();

    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.isEditMode = true;
      this.listingId = Number(id);
      this.loadListing(this.listingId);
    }
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe({
      next: (data) => {
        this.categories = data;
      },
      error: (error) => {
        console.error('Erreur catégories:', error);
        this.errorMessage = 'Impossible de charger les catégories.';
      }
    });
  }

  loadListing(id: number): void {
    this.loading = true;

    this.listingService.getById(id).subscribe({
      next: (listing) => {
        this.listingForm.patchValue({
          title: listing.title,
          description: listing.description,
          price: listing.price,
          city: listing.city,
          listingType: listing.listingType,
          categoryId: listing.category?.id ?? ''
        });

        this.currentImageUrl = listing.imageUrl || '';
        this.imagePreviewUrl = this.getImageUrl(this.currentImageUrl);
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur chargement annonce:', error);
        this.errorMessage = 'Impossible de charger ce produit.';
        this.loading = false;
      }
    });
  }

  onImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    if (!file.type.startsWith('image/')) {
      this.errorMessage = 'Veuillez sélectionner un fichier image valide.';
      input.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      this.errorMessage = 'L’image ne doit pas dépasser 5 Mo.';
      input.value = '';
      return;
    }

    if (this.imagePreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(this.imagePreviewUrl);
    }

    this.errorMessage = '';
    this.selectedImage = file;
    this.imagePreviewUrl = URL.createObjectURL(file);

    console.log('Image sélectionnée:', file.name);
  }

  removeImage(): void {
    if (this.imagePreviewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(this.imagePreviewUrl);
    }

    this.selectedImage = null;
    this.currentImageUrl = '';
    this.imagePreviewUrl = '';
  }

  getImageUrl(imageUrl: string): string {
    if (!imageUrl) {
      return '';
    }

    if (
      imageUrl.startsWith('http://') ||
      imageUrl.startsWith('https://') ||
      imageUrl.startsWith('blob:')
    ) {
      return imageUrl;
    }

    return 'http://localhost:8081' + imageUrl;
  }

  onSubmit(): void {
    if (this.listingForm.invalid) {
      this.listingForm.markAllAsTouched();
      return;
    }

    if (this.loading) {
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const imageUrl$ = this.selectedImage
      ? this.listingService.uploadImage(this.selectedImage).pipe(
          map((response) => {
            if (!response || !response.imageUrl) {
              throw new Error('Le serveur n’a pas retourné imageUrl.');
            }

            console.log('Image uploadée:', response.imageUrl);
            return response.imageUrl;
          })
        )
      : of(this.currentImageUrl);

    imageUrl$
      .pipe(
        switchMap((imageUrl) => {
          const formValue = this.listingForm.getRawValue();

          const listing = {
            title: formValue.title.trim(),
            description: formValue.description.trim(),
            price: Number(formValue.price),
            city: formValue.city.trim(),
            listingType: formValue.listingType,
            user: { id: this.currentUserId },
            category: { id: Number(formValue.categoryId) },
            imageUrl: imageUrl || null
          };

          console.log('Annonce envoyée:', listing);

          if (this.isEditMode && this.listingId !== null) {
            return this.listingService.update(this.listingId, listing as any);
          }

          return this.listingService.create(listing as any);
        }),

        catchError((error) => {
          console.error('Erreur publication:', error);

          this.errorMessage = error.message?.includes('imageUrl')
            ? 'Le serveur n’a pas retourné l’adresse de l’image.'
            : 'Impossible d’envoyer ou d’enregistrer le produit.';

          return EMPTY;
        }),

        finalize(() => {
          this.loading = false;
        })
      )
      .subscribe({
        next: (response) => {
          console.log('Produit enregistré:', response);
          alert('Produit enregistré avec succès !');
          this.router.navigate(['/listings']);
        }
      });
  }

  cancel(): void {
    this.router.navigate(['/listings']);
  }
}

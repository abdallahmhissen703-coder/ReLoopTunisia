
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-listing-details-button',
  standalone: true,
  templateUrl: './listing-details-button.html',
  styleUrl: './listing-details-button.css'
})
export class ListingDetailsButton {

  @Input() listingId?: number;

  @Output() openDetails = new EventEmitter<number>();

  onClick(): void {
    if (this.listingId !== undefined) {
      this.openDetails.emit(this.listingId);
    }
  }
}

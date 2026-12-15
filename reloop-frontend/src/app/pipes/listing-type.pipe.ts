
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'listingType',
  standalone: true
})
export class ListingTypePipe implements PipeTransform {

  transform(type: string | null | undefined): string {
    switch (type) {
      case 'SALE':
        return 'À vendre';
      case 'DONATION':
        return 'Don';
      case 'EXCHANGE':
        return 'Échange';
      default:
        return type || 'Non spécifié';
    }
  }
}


package com.reloop.tunisia.service;

import com.reloop.tunisia.model.Listing;
import com.reloop.tunisia.repository.ListingRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ListingService {

    private final ListingRepository listingRepository;

    public ListingService(ListingRepository listingRepository) {
        this.listingRepository = listingRepository;
    }

    public List<Listing> getAllListings() {
        return listingRepository.findAll();
    }

    public Optional<Listing> getListingById(Long id) {
        return listingRepository.findById(id);
    }

    public Listing createListing(Listing listing) {
        return listingRepository.save(listing);
    }

    public Listing updateListing(Long id, Listing updatedListing) {
        return listingRepository.findById(id).map(listing -> {
            listing.setTitle(updatedListing.getTitle());
            listing.setDescription(updatedListing.getDescription());
            listing.setPrice(updatedListing.getPrice());
            listing.setCity(updatedListing.getCity());
            listing.setListingType(updatedListing.getListingType());
            listing.setStatus(updatedListing.getStatus());
            listing.setImageUrl(updatedListing.getImageUrl());
            listing.setUser(updatedListing.getUser());
            listing.setCategory(updatedListing.getCategory());

            return listingRepository.save(listing);
        }).orElseThrow(() -> new RuntimeException("Listing not found"));
    }

    public void deleteListing(Long id) {
        listingRepository.deleteById(id);
    }

    public List<Listing> findAvailableListingsByCategoryAndCity(
            String categoryName, String city) {
        return listingRepository.findAvailableListingsByCategoryAndCity(
                categoryName, city);
    }
}

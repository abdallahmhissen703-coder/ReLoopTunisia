package com.reloop.tunisia.controller;

import com.reloop.tunisia.model.Listing;
import com.reloop.tunisia.service.ListingService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/listings")
public class ListingController {

    private final ListingService listingService;

    public ListingController(ListingService listingService) {
        this.listingService = listingService;
    }

    @GetMapping
    public List<Listing> getAllListings() {
        return listingService.getAllListings();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Listing> getListingById(@PathVariable Long id) {
        return listingService.getListingById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public Listing createListing(@Valid @RequestBody Listing listing) {
        return listingService.createListing(listing);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Listing> updateListing(
            @PathVariable Long id,
            @Valid @RequestBody Listing listing) {
        try {
            return ResponseEntity.ok(
                    listingService.updateListing(id, listing));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteListing(@PathVariable Long id) {
        if (listingService.getListingById(id).isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        listingService.deleteListing(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/search")
    public List<Listing> searchAvailableListings(
            @RequestParam String categoryName,
            @RequestParam String city) {
        return listingService.findAvailableListingsByCategoryAndCity(
                categoryName, city);
    }
}
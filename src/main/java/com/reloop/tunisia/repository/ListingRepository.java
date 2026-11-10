
package com.reloop.tunisia.repository;

import com.reloop.tunisia.model.Listing;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ListingRepository extends JpaRepository<Listing, Long> {

    @Query("SELECT l FROM Listing l " +
            "WHERE l.category.name = :categoryName " +
            "AND LOWER(l.city) = LOWER(:city) " +
            "AND l.status = 'AVAILABLE'")
    List<Listing> findAvailableListingsByCategoryAndCity(
            @Param("categoryName") String categoryName,
            @Param("city") String city);
}


package com.reloop.tunisia.repository;

import com.reloop.tunisia.model.Workshop;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WorkshopRepository extends JpaRepository<Workshop, Long> {

    @Query("SELECT w FROM Workshop w " +
            "JOIN Review r ON r.workshop.id = w.id " +
            "GROUP BY w " +
            "ORDER BY AVG(r.rating) DESC")
    List<Workshop> findWorkshopsOrderByAverageRating();
}

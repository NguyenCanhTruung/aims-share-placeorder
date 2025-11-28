package com.example.aims.repository;

import com.example.aims.entity.Media;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * DATA ACCESS LAYER
 * Responsible for: Database operations only
 */
@Repository
public interface MediaRepository extends JpaRepository<Media, Long> {
    
    // Query method: Search by title (case-insensitive, partial match)
    List<Media> findByTitleContainingIgnoreCase(String title);
    
    // Query method: Find by category
    List<Media> findByCategory(String category);
    
    // Query method: Find by price range
    List<Media> findByPriceBetween(Double minPrice, Double maxPrice);
}

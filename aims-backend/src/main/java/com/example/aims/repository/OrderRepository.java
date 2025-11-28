package com.example.aims.repository;

import com.example.aims.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * DATA ACCESS LAYER
 * Responsible for: Order database operations
 */
@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    
    // Query method: Find orders by status
    List<Order> findByStatus(String status);
}

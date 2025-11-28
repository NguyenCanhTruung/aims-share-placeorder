package com.example.aims.repository;

import com.example.aims.entity.OrderMedia;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface OrderMediaRepository extends JpaRepository<OrderMedia, Long> {
}

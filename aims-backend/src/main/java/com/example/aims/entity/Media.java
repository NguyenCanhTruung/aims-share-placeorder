package com.example.aims.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Inheritance(strategy = InheritanceType.JOINED)
@Data
@NoArgsConstructor
public abstract class Media {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String title;
    
    private String category;
    
    @Column(nullable = false)
    private Double price;
    
    private Double value;
    
    @Column(nullable = false)
    private Integer quantity; // Stock
    
    private Double weight;
    
    private String imageUrl;
}

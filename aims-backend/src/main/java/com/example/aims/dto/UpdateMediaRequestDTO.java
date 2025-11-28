package com.example.aims.dto;

import jakarta.validation.constraints.Min;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class UpdateMediaRequestDTO {
    
    private String title;
    private String category;
    
    @Min(value = 0, message = "Price must be positive")
    private Double price;
    
    @Min(value = 0, message = "Quantity must be non-negative")
    private Integer quantity;
    
    @Min(value = 0, message = "Weight must be positive")
    private Double weight;
    
    private String imageUrl;
    
    // Book fields
    private String author;
    private String publisher;
    private Integer numOfPages;
    private String language;
    
    // CD fields
    private String artist;
    private String recordLabel;
    private String musicType;
    
    // DVD fields
    private String director;
    private Integer runtime;
    private String studio;
}

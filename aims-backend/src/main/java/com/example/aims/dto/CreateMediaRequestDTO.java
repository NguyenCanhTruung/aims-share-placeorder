package com.example.aims.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreateMediaRequestDTO {
    
    @NotBlank(message = "Type is required (BOOK, CD, DVD)")
    private String type; // "BOOK", "CD", "DVD"
    
    @NotBlank(message = "Title is required")
    private String title;
    
    @NotBlank(message = "Category is required")
    private String category;
    
    @NotNull(message = "Price is required")
    @Min(value = 0, message = "Price must be positive")
    private Double price;
    
    @NotNull(message = "Quantity is required")
    @Min(value = 0, message = "Quantity must be non-negative")
    private Integer quantity;
    
    @NotNull(message = "Weight is required")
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

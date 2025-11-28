package com.example.aims.entity;

import jakarta.persistence.Entity;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

@Entity
@Data
@EqualsAndHashCode(callSuper = true)
@NoArgsConstructor
public class Book extends Media {
    
    private String author;
    private String coverType;
    private String publisher;
    private LocalDate publishDate;
    private Integer numOfPages;
    private String language;
    private String bookCategory;
}

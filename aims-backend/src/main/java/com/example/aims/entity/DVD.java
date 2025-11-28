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
public class DVD extends Media {
    
    private String discType;
    private String director;
    private Integer runtime; // in minutes
    private String studio;
    private String subtitle;
    private LocalDate releaseDate;
}

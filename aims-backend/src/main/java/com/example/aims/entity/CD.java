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
public class CD extends Media {
    
    private String artist;
    private String recordLabel;
    private String musicType;
    private LocalDate releaseDate;
}

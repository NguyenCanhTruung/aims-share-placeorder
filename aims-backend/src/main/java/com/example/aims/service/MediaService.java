package com.example.aims.service;

import com.example.aims.dto.CreateMediaRequestDTO;
import com.example.aims.dto.UpdateMediaRequestDTO;
import com.example.aims.entity.*;
import com.example.aims.repository.MediaRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class MediaService {

    private final MediaRepository mediaRepository;

    /**
     * Search media by title (case-insensitive, partial match)
     * If title is null or empty, return all media
     * @param title Search term
     * @return List of media matching the search
     */
    public List<Media> searchMedia(String title) {
        if (title != null && !title.trim().isEmpty()) {
            return mediaRepository.findByTitleContainingIgnoreCase(title.trim());
        }
        return mediaRepository.findAll();
    }

    /**
     * Get media by ID
     * @param id Media ID
     * @return Optional containing media if found
     */
    public Optional<Media> getMediaById(Long id) {
        return mediaRepository.findById(id);
    }

    /**
     * Get all media by category
     * @param category Category name
     * @return List of media in that category
     */
    public List<Media> getMediaByCategory(String category) {
        return mediaRepository.findByCategory(category);
    }

    /**
     * Check if media has sufficient stock
     * @param id Media ID
     * @param quantity Required quantity
     * @return true if stock is sufficient, false otherwise
     */
    public boolean hasStock(Long id, Integer quantity) {
        Optional<Media> media = mediaRepository.findById(id);
        return media.isPresent() && media.get().getQuantity() >= quantity;
    }

    /**
     * Create new media (Book, CD, or DVD)
     * Handles polymorphism by creating appropriate subclass
     * @param dto Create media request DTO
     * @return Created media entity
     */
    @Transactional
    public Media createMedia(CreateMediaRequestDTO dto) {
        Media media;
        
        // Create appropriate subclass based on type
        switch (dto.getType().toUpperCase()) {
            case "BOOK":
                Book book = new Book();
                book.setAuthor(dto.getAuthor());
                book.setPublisher(dto.getPublisher());
                book.setNumOfPages(dto.getNumOfPages());
                book.setLanguage(dto.getLanguage());
                media = book;
                break;
                
            case "CD":
                CD cd = new CD();
                cd.setArtist(dto.getArtist());
                cd.setRecordLabel(dto.getRecordLabel());
                cd.setMusicType(dto.getMusicType());
                media = cd;
                break;
                
            case "DVD":
                DVD dvd = new DVD();
                dvd.setDirector(dto.getDirector());
                dvd.setRuntime(dto.getRuntime());
                dvd.setStudio(dto.getStudio());
                media = dvd;
                break;
                
            default:
                throw new IllegalArgumentException(
                    "Invalid media type: " + dto.getType() + ". Must be BOOK, CD, or DVD"
                );
        }
        
        // Set common fields for all media types
        media.setTitle(dto.getTitle());
        media.setCategory(dto.getCategory());
        media.setPrice(dto.getPrice());
        media.setQuantity(dto.getQuantity());
        media.setWeight(dto.getWeight());
        media.setImageUrl(dto.getImageUrl());
        
        return mediaRepository.save(media);
    }

    /**
     * Update existing media
     * Only updates fields that are provided (not null)
     * Handles type-specific fields based on actual media type
     * @param id Media ID to update
     * @param dto Update media request DTO
     * @return Updated media entity
     */
    @Transactional
    public Media updateMedia(Long id, UpdateMediaRequestDTO dto) {
        // Find existing media
        Media media = mediaRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Media not found with ID: " + id));
        
        // Update common fields (only if provided)
        if (dto.getTitle() != null) {
            media.setTitle(dto.getTitle());
        }
        if (dto.getCategory() != null) {
            media.setCategory(dto.getCategory());
        }
        if (dto.getPrice() != null) {
            media.setPrice(dto.getPrice());
        }
        if (dto.getQuantity() != null) {
            media.setQuantity(dto.getQuantity());
        }
        if (dto.getWeight() != null) {
            media.setWeight(dto.getWeight());
        }
        if (dto.getImageUrl() != null) {
            media.setImageUrl(dto.getImageUrl());
        }
        
        // Update type-specific fields based on actual type
        if (media instanceof Book) {
            Book book = (Book) media;
            if (dto.getAuthor() != null) {
                book.setAuthor(dto.getAuthor());
            }
            if (dto.getPublisher() != null) {
                book.setPublisher(dto.getPublisher());
            }
            if (dto.getNumOfPages() != null) {
                book.setNumOfPages(dto.getNumOfPages());
            }
            if (dto.getLanguage() != null) {
                book.setLanguage(dto.getLanguage());
            }
        } else if (media instanceof CD) {
            CD cd = (CD) media;
            if (dto.getArtist() != null) {
                cd.setArtist(dto.getArtist());
            }
            if (dto.getRecordLabel() != null) {
                cd.setRecordLabel(dto.getRecordLabel());
            }
            if (dto.getMusicType() != null) {
                cd.setMusicType(dto.getMusicType());
            }
        } else if (media instanceof DVD) {
            DVD dvd = (DVD) media;
            if (dto.getDirector() != null) {
                dvd.setDirector(dto.getDirector());
            }
            if (dto.getRuntime() != null) {
                dvd.setRuntime(dto.getRuntime());
            }
            if (dto.getStudio() != null) {
                dvd.setStudio(dto.getStudio());
            }
        }
        
        return mediaRepository.save(media);
    }

    /**
     * Delete media by ID
     * @param id Media ID to delete
     * @throws IllegalArgumentException if media not found
     */
    @Transactional
    public void deleteMedia(Long id) {
        if (!mediaRepository.existsById(id)) {
            throw new IllegalArgumentException("Media not found with ID: " + id);
        }
        mediaRepository.deleteById(id);
    }
}

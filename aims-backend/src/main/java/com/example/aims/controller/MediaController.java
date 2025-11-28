package com.example.aims.controller;

import com.example.aims.dto.CreateMediaRequestDTO;
import com.example.aims.dto.UpdateMediaRequestDTO;
import com.example.aims.entity.Media;
import com.example.aims.service.MediaService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/media")
@RequiredArgsConstructor
public class MediaController {

    private final MediaService mediaService;

    // Existing endpoints...
    
    /**
     * Get all media or search by title
     * GET /api/v1/media?title=...
     */
    @GetMapping
    public ResponseEntity<List<Media>> getAllMedia(@RequestParam(required = false) String title) {
        List<Media> mediaList = mediaService.searchMedia(title);
        if (mediaList.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(mediaList);
    }

    /**
     * Get media by ID
     * GET /api/v1/media/{id}
     */
    @GetMapping("/{id}")
    public ResponseEntity<?> getMediaById(@PathVariable Long id) {
        return mediaService.getMediaById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /**
     * Get media by category
     * GET /api/v1/media/category/{category}
     */
    @GetMapping("/category/{category}")
    public ResponseEntity<List<Media>> getMediaByCategory(@PathVariable String category) {
        List<Media> mediaList = mediaService.getMediaByCategory(category);
        if (mediaList.isEmpty()) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(mediaList);
    }

    // ✅ NEW: Create Media
    /**
     * Create new media (Book, CD, or DVD)
     * POST /api/v1/media
     */
    @PostMapping
    public ResponseEntity<?> createMedia(@Valid @RequestBody CreateMediaRequestDTO request) {
        try {
            Media createdMedia = mediaService.createMedia(request);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdMedia);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to create media: " + e.getMessage());
        }
    }

    // ✅ NEW: Update Media
    /**
     * Update existing media
     * PUT /api/v1/media/{id}
     */
    @PutMapping("/{id}")
    public ResponseEntity<?> updateMedia(
            @PathVariable Long id,
            @Valid @RequestBody UpdateMediaRequestDTO request) {
        try {
            Media updatedMedia = mediaService.updateMedia(id, request);
            return ResponseEntity.ok(updatedMedia);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to update media: " + e.getMessage());
        }
    }

    // ✅ NEW: Delete Media
    /**
     * Delete media by ID
     * DELETE /api/v1/media/{id}
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteMedia(@PathVariable Long id) {
        try {
            mediaService.deleteMedia(id);
            return ResponseEntity.ok("Media deleted successfully");
        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Failed to delete media: " + e.getMessage());
        }
    }
}

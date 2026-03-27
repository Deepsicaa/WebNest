package com.weblibrary.controller;

import com.weblibrary.model.Review;
import com.weblibrary.model.User;
import com.weblibrary.service.ReviewService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/reviews")
@RequiredArgsConstructor
public class ReviewController {

    private final ReviewService reviewService;

    @PostMapping
    public ResponseEntity<?> addReview(@RequestBody ReviewRequest request, Authentication authentication) {
        try {
            User currentUser = (User) authentication.getPrincipal();
            Review review = reviewService.addReview(
                    currentUser.getId(),
                    request.getWebsiteId(),
                    request.getRating(),
                    request.getComment(),
                    currentUser.getUsername()
            );
            return ResponseEntity.ok(review);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/website/{websiteId}")
    public ResponseEntity<List<Review>> getByWebsite(@PathVariable String websiteId) {
        return ResponseEntity.ok(reviewService.getByWebsite(websiteId));
    }

    @Data
    static class ReviewRequest {
        private String websiteId;
        private int rating;
        private String comment;
    }
}

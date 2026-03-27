package com.weblibrary.service;

import com.weblibrary.model.Review;
import com.weblibrary.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.OptionalDouble;

@Service
@RequiredArgsConstructor
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final WebsiteService websiteService;

    public Review addReview(String userId, String websiteId, int rating, String comment, String username) {
        if (rating < 1 || rating > 5) {
            throw new RuntimeException("Rating must be between 1 and 5");
        }

        // Update or create review (one review per user per website)
        Review existing = reviewRepository.findByUserIdAndWebsiteId(userId, websiteId).orElse(null);
        Review review;

        if (existing != null) {
            existing.setRating(rating);
            existing.setComment(comment);
            existing.setCreatedAt(LocalDateTime.now());
            review = reviewRepository.save(existing);
        } else {
            review = Review.builder()
                    .userId(userId)
                    .websiteId(websiteId)
                    .rating(rating)
                    .comment(comment)
                    .username(username)
                    .createdAt(LocalDateTime.now())
                    .build();
            review = reviewRepository.save(review);
        }

        // Recalculate average rating
        List<Review> allReviews = reviewRepository.findByWebsiteId(websiteId);
        OptionalDouble avg = allReviews.stream().mapToInt(Review::getRating).average();
        double newAvg = avg.orElse(0.0);
        websiteService.updateAverageRating(websiteId, Math.round(newAvg * 10.0) / 10.0, allReviews.size());

        return review;
    }

    public List<Review> getByWebsite(String websiteId) {
        return reviewRepository.findByWebsiteIdOrderByCreatedAtDesc(websiteId);
    }
}

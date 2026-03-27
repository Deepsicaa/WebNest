package com.weblibrary.repository;

import com.weblibrary.model.Review;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ReviewRepository extends MongoRepository<Review, String> {
    List<Review> findByWebsiteId(String websiteId);
    List<Review> findByUserId(String userId);
    Optional<Review> findByUserIdAndWebsiteId(String userId, String websiteId);
    List<Review> findByWebsiteIdOrderByCreatedAtDesc(String websiteId);
}

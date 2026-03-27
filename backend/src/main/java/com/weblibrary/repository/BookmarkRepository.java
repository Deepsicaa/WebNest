package com.weblibrary.repository;

import com.weblibrary.model.Bookmark;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface BookmarkRepository extends MongoRepository<Bookmark, String> {
    List<Bookmark> findByUserId(String userId);
    Optional<Bookmark> findByUserIdAndWebsiteId(String userId, String websiteId);
    boolean existsByUserIdAndWebsiteId(String userId, String websiteId);
    long countByWebsiteId(String websiteId);
    void deleteByUserIdAndWebsiteId(String userId, String websiteId);
}

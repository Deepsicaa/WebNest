package com.weblibrary.repository;

import com.weblibrary.model.Website;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WebsiteRepository extends MongoRepository<Website, String> {
    List<Website> findByCategory(String category);
    List<Website> findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(String name, String description);
    List<Website> findByTagsContainingIgnoreCase(String tag);
    List<Website> findByCategoryIn(List<String> categories);
}

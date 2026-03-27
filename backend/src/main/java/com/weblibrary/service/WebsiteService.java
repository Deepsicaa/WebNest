package com.weblibrary.service;

import com.weblibrary.model.Website;
import com.weblibrary.repository.WebsiteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;
import java.util.stream.Stream;

@Service
@RequiredArgsConstructor
public class WebsiteService {

    private final WebsiteRepository websiteRepository;
    private final MongoTemplate mongoTemplate;

    public List<Website> getAll() {
        return websiteRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }

    public Optional<Website> getById(String id) {
        return websiteRepository.findById(id);
    }

    public Website create(Website website) {
        website.setCreatedAt(LocalDateTime.now());
        if (website.getViewCount() == 0) website.setViewCount(0);
        if (website.getBookmarkCount() == 0) website.setBookmarkCount(0);
        if (website.getAverageRating() == 0) website.setAverageRating(0.0);
        return websiteRepository.save(website);
    }

    public void delete(String id) {
        websiteRepository.deleteById(id);
    }

    public List<Website> getByCategory(String category) {
        return websiteRepository.findByCategory(category);
    }

    public List<Website> getTrending() {
        return websiteRepository.findAll().stream()
                .sorted(Comparator.comparingDouble(w ->
                        -((w.getBookmarkCount() * 3.0) + (w.getViewCount() * 1.0) + (w.getAverageRating() * 20.0))))
                .limit(12)
                .collect(Collectors.toList());
    }

    public List<Website> search(String query) {
        if (query == null || query.isBlank()) {
            return getAll();
        }
        List<Website> byNameOrDesc = websiteRepository
                .findByNameContainingIgnoreCaseOrDescriptionContainingIgnoreCase(query, query);
        List<Website> byTag = websiteRepository.findByTagsContainingIgnoreCase(query);

        return Stream.concat(byNameOrDesc.stream(), byTag.stream())
                .distinct()
                .collect(Collectors.toList());
    }

    public Website incrementViewCount(String id) {
        Website website = websiteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Website not found"));
        website.setViewCount(website.getViewCount() + 1);
        return websiteRepository.save(website);
    }

    public Website incrementBookmarkCount(String id) {
        Website website = websiteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Website not found"));
        website.setBookmarkCount(website.getBookmarkCount() + 1);
        return websiteRepository.save(website);
    }

    public Website decrementBookmarkCount(String id) {
        Website website = websiteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Website not found"));
        if (website.getBookmarkCount() > 0) {
            website.setBookmarkCount(website.getBookmarkCount() - 1);
        }
        return websiteRepository.save(website);
    }

    public Website updateAverageRating(String id, double newAvg, int reviewCount) {
        Website website = websiteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Website not found"));
        website.setAverageRating(newAvg);
        website.setReviewCount(reviewCount);
        return websiteRepository.save(website);
    }

    public List<Website> getByCategoryIn(List<String> categories) {
        return websiteRepository.findByCategoryIn(categories);
    }

    public long countWebsites() {
        return websiteRepository.count();
    }
}

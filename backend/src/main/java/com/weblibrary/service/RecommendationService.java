package com.weblibrary.service;

import com.weblibrary.model.Bookmark;
import com.weblibrary.model.User;
import com.weblibrary.model.Website;
import com.weblibrary.repository.WebsiteRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class RecommendationService {

    private final BookmarkService bookmarkService;
    private final WebsiteService websiteService;
    private final UserService userService;

    public List<Website> getRecommendations(String userId) {
        // Get user's bookmarked website IDs
        List<Bookmark> userBookmarks = bookmarkService.getUserBookmarks(userId);
        Set<String> bookmarkedIds = userBookmarks.stream()
                .map(Bookmark::getWebsiteId)
                .collect(Collectors.toSet());

        // Gather categories from bookmarked websites
        Set<String> bookmarkedCategories = new HashSet<>();
        for (String websiteId : bookmarkedIds) {
            websiteService.getById(websiteId).ifPresent(w -> bookmarkedCategories.add(w.getCategory()));
        }

        // Also include user's category preferences
        userService.findById(userId).ifPresent(user ->
                bookmarkedCategories.addAll(user.getCategoryPreferences()));

        // If no preferences found, return trending
        if (bookmarkedCategories.isEmpty()) {
            return websiteService.getTrending().stream()
                    .filter(w -> !bookmarkedIds.contains(w.getId()))
                    .limit(10)
                    .collect(Collectors.toList());
        }

        // Get websites in those categories, excluding already-bookmarked
        List<Website> candidates = websiteService.getByCategoryIn(new ArrayList<>(bookmarkedCategories))
                .stream()
                .filter(w -> !bookmarkedIds.contains(w.getId()))
                .sorted(Comparator.comparingDouble(Website::getAverageRating).reversed())
                .limit(12)
                .collect(Collectors.toList());

        // If not enough, pad with trending
        if (candidates.size() < 6) {
            List<Website> trending = websiteService.getTrending().stream()
                    .filter(w -> !bookmarkedIds.contains(w.getId()))
                    .filter(w -> candidates.stream().noneMatch(c -> c.getId().equals(w.getId())))
                    .limit(12 - candidates.size())
                    .collect(Collectors.toList());
            candidates.addAll(trending);
        }

        return candidates;
    }
}

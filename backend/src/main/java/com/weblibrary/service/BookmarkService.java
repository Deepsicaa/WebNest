package com.weblibrary.service;

import com.weblibrary.model.Bookmark;
import com.weblibrary.repository.BookmarkRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class BookmarkService {

    private final BookmarkRepository bookmarkRepository;
    private final WebsiteService websiteService;

    public Bookmark addBookmark(String userId, String websiteId) {
        if (bookmarkRepository.existsByUserIdAndWebsiteId(userId, websiteId)) {
            throw new RuntimeException("Already bookmarked");
        }
        Bookmark bookmark = Bookmark.builder()
                .userId(userId)
                .websiteId(websiteId)
                .createdAt(LocalDateTime.now())
                .build();
        Bookmark saved = bookmarkRepository.save(bookmark);
        websiteService.incrementBookmarkCount(websiteId);
        return saved;
    }

    public void removeBookmark(String bookmarkId) {
        Bookmark bookmark = bookmarkRepository.findById(bookmarkId)
                .orElseThrow(() -> new RuntimeException("Bookmark not found"));
        websiteService.decrementBookmarkCount(bookmark.getWebsiteId());
        bookmarkRepository.deleteById(bookmarkId);
    }

    public void removeBookmarkByUserAndWebsite(String userId, String websiteId) {
        Optional<Bookmark> bookmark = bookmarkRepository.findByUserIdAndWebsiteId(userId, websiteId);
        bookmark.ifPresent(b -> {
            websiteService.decrementBookmarkCount(b.getWebsiteId());
            bookmarkRepository.delete(b);
        });
    }

    public List<Bookmark> getUserBookmarks(String userId) {
        return bookmarkRepository.findByUserId(userId);
    }

    public boolean isBookmarked(String userId, String websiteId) {
        return bookmarkRepository.existsByUserIdAndWebsiteId(userId, websiteId);
    }

    public long countBookmarks() {
        return bookmarkRepository.count();
    }
}

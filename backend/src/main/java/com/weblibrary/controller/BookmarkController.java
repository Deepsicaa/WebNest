package com.weblibrary.controller;

import com.weblibrary.model.Bookmark;
import com.weblibrary.service.BookmarkService;
import lombok.Data;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/bookmarks")
@RequiredArgsConstructor
public class BookmarkController {

    private final BookmarkService bookmarkService;

    @PostMapping
    public ResponseEntity<?> addBookmark(@RequestBody BookmarkRequest request) {
        try {
            Bookmark bookmark = bookmarkService.addBookmark(request.getUserId(), request.getWebsiteId());
            return ResponseEntity.ok(bookmark);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> removeBookmark(@PathVariable String id) {
        try {
            bookmarkService.removeBookmark(id);
            return ResponseEntity.ok(Map.of("message", "Bookmark removed"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/remove")
    public ResponseEntity<?> removeByUserAndWebsite(@RequestParam String userId, @RequestParam String websiteId) {
        bookmarkService.removeBookmarkByUserAndWebsite(userId, websiteId);
        return ResponseEntity.ok(Map.of("message", "Bookmark removed"));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<Bookmark>> getUserBookmarks(@PathVariable String userId) {
        return ResponseEntity.ok(bookmarkService.getUserBookmarks(userId));
    }

    @GetMapping("/check")
    public ResponseEntity<Map<String, Boolean>> checkBookmark(
            @RequestParam String userId,
            @RequestParam String websiteId) {
        boolean isBookmarked = bookmarkService.isBookmarked(userId, websiteId);
        return ResponseEntity.ok(Map.of("bookmarked", isBookmarked));
    }

    @Data
    static class BookmarkRequest {
        private String userId;
        private String websiteId;
    }
}

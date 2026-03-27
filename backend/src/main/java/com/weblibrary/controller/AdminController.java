package com.weblibrary.controller;

import com.weblibrary.model.Website;
import com.weblibrary.service.BookmarkService;
import com.weblibrary.service.UserService;
import com.weblibrary.service.WebsiteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserService userService;
    private final WebsiteService websiteService;
    private final BookmarkService bookmarkService;

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Long>> getStats() {
        Map<String, Long> stats = Map.of(
                "totalUsers", userService.countUsers(),
                "totalWebsites", websiteService.countWebsites(),
                "totalBookmarks", bookmarkService.countBookmarks()
        );
        return ResponseEntity.ok(stats);
    }

    @PostMapping("/websites")
    public ResponseEntity<?> addWebsite(@RequestBody Website website) {
        try {
            Website saved = websiteService.create(website);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/websites")
    public ResponseEntity<List<Website>> getAllWebsites() {
        return ResponseEntity.ok(websiteService.getAll());
    }

    @DeleteMapping("/websites/{id}")
    public ResponseEntity<?> deleteWebsite(@PathVariable String id) {
        websiteService.delete(id);
        return ResponseEntity.ok(Map.of("message", "Website deleted successfully"));
    }
}

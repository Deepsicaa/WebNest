package com.weblibrary.controller;

import com.weblibrary.model.Website;
import com.weblibrary.service.WebsiteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/websites")
@RequiredArgsConstructor
public class WebsiteController {

    private final WebsiteService websiteService;

    @GetMapping
    public ResponseEntity<List<Website>> getAll() {
        return ResponseEntity.ok(websiteService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getById(@PathVariable String id) {
        return websiteService.getById(id)
                .map(w -> {
                    websiteService.incrementViewCount(id);
                    return ResponseEntity.ok(w);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<?> create(@RequestBody Website website) {
        try {
            Website saved = websiteService.create(website);
            return ResponseEntity.ok(saved);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable String id) {
        websiteService.delete(id);
        return ResponseEntity.ok(Map.of("message", "Website deleted"));
    }

    @GetMapping("/category/{category}")
    public ResponseEntity<List<Website>> getByCategory(@PathVariable String category) {
        return ResponseEntity.ok(websiteService.getByCategory(category));
    }

    @GetMapping("/trending")
    public ResponseEntity<List<Website>> getTrending() {
        return ResponseEntity.ok(websiteService.getTrending());
    }

    @GetMapping("/search")
    public ResponseEntity<List<Website>> search(@RequestParam(required = false, defaultValue = "") String q) {
        return ResponseEntity.ok(websiteService.search(q));
    }
}

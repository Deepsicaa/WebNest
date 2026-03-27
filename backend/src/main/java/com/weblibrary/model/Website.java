package com.weblibrary.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "websites")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Website {

    @Id
    private String id;

    private String name;
    private String description;
    private String url;
    private String category;

    @Builder.Default
    private List<String> tags = new ArrayList<>();

    private String addedBy;

    @Builder.Default
    private long viewCount = 0;

    @Builder.Default
    private long bookmarkCount = 0;

    @Builder.Default
    private double averageRating = 0.0;

    @Builder.Default
    private int reviewCount = 0;

    private LocalDateTime createdAt;
    private String imageUrl;
}

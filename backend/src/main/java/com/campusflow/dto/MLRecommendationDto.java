package com.campusflow.dto;

import java.util.List;

public class MLRecommendationDto {

    private String status;
    private String reason;
    private List<RecommendationItem> items;

    public MLRecommendationDto() {}

    public MLRecommendationDto(String status, String reason, List<RecommendationItem> items) {
        this.status = status;
        this.reason = reason;
        this.items = items;
    }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getReason() { return reason; }
    public void setReason(String reason) { this.reason = reason; }

    public List<RecommendationItem> getItems() { return items; }
    public void setItems(List<RecommendationItem> items) { this.items = items; }

    public static class RecommendationItem {
        private String foodName;
        private Double similarity;
        private String category;
        private Double price;
        private String description;

        public RecommendationItem() {}

        public RecommendationItem(String foodName, Double similarity, String category, Double price, String description) {
            this.foodName = foodName;
            this.similarity = similarity;
            this.category = category;
            this.price = price;
            this.description = description;
        }

        public String getFoodName() { return foodName; }
        public void setFoodName(String foodName) { this.foodName = foodName; }

        public Double getSimilarity() { return similarity; }
        public void setSimilarity(Double similarity) { this.similarity = similarity; }

        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }

        public Double getPrice() { return price; }
        public void setPrice(Double price) { this.price = price; }

        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
    }
}

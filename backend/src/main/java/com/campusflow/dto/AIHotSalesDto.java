package com.campusflow.dto;

import com.campusflow.entity.FoodCategory;
import java.util.List;

public class AIHotSalesDto {
    private FoodCategory category; // FOOD or SNACK
    private List<HotSaleItem> rankings;
    private String aiAnalysisSummary;

    public static class HotSaleItem {
        private int rank;
        private Long foodItemId;
        private String foodName;
        private long orderCount;
        private String popularityTrend; // e.g. "+18% vs yesterday"

        public HotSaleItem() {}

        public HotSaleItem(int rank, Long foodItemId, String foodName, long orderCount, String popularityTrend) {
            this.rank = rank;
            this.foodItemId = foodItemId;
            this.foodName = foodName;
            this.orderCount = orderCount;
            this.popularityTrend = popularityTrend;
        }

        public int getRank() { return rank; }
        public void setRank(int rank) { this.rank = rank; }

        public Long getFoodItemId() { return foodItemId; }
        public void setFoodItemId(Long foodItemId) { this.foodItemId = foodItemId; }

        public String getFoodName() { return foodName; }
        public void setFoodName(String foodName) { this.foodName = foodName; }

        public long getOrderCount() { return orderCount; }
        public void setOrderCount(long orderCount) { this.orderCount = orderCount; }

        public String getPopularityTrend() { return popularityTrend; }
        public void setPopularityTrend(String popularityTrend) { this.popularityTrend = popularityTrend; }
    }

    public AIHotSalesDto() {}

    public AIHotSalesDto(FoodCategory category, List<HotSaleItem> rankings, String aiAnalysisSummary) {
        this.category = category;
        this.rankings = rankings;
        this.aiAnalysisSummary = aiAnalysisSummary;
    }

    public FoodCategory getCategory() { return category; }
    public void setCategory(FoodCategory category) { this.category = category; }

    public List<HotSaleItem> getRankings() { return rankings; }
    public void setRankings(List<HotSaleItem> rankings) { this.rankings = rankings; }

    public String getAiAnalysisSummary() { return aiAnalysisSummary; }
    public void setAiAnalysisSummary(String aiAnalysisSummary) { this.aiAnalysisSummary = aiAnalysisSummary; }
}

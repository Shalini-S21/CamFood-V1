package com.campusflow.dto;

import java.util.List;

public class AIDemandPredictionDto {
    private Long canteenId;
    private String canteenName;
    private List<PredictionItem> predictions;
    private String vendorPreparationRecommendation;

    public static class PredictionItem {
        private Long foodItemId;
        private String foodName;
        private String category;
        private int predictedDemandOrders;
        private String demandLevel; // High, Moderate, Surge
        private int recommendedPortions;
        private String rationale;

        public PredictionItem() {}

        public PredictionItem(Long foodItemId, String foodName, String category, 
                              int predictedDemandOrders, String demandLevel, 
                              int recommendedPortions, String rationale) {
            this.foodItemId = foodItemId;
            this.foodName = foodName;
            this.category = category;
            this.predictedDemandOrders = predictedDemandOrders;
            this.demandLevel = demandLevel;
            this.recommendedPortions = recommendedPortions;
            this.rationale = rationale;
        }

        public Long getFoodItemId() { return foodItemId; }
        public void setFoodItemId(Long foodItemId) { this.foodItemId = foodItemId; }

        public String getFoodName() { return foodName; }
        public void setFoodName(String foodName) { this.foodName = foodName; }

        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }

        public int getPredictedDemandOrders() { return predictedDemandOrders; }
        public void setPredictedDemandOrders(int predictedDemandOrders) { this.predictedDemandOrders = predictedDemandOrders; }

        public String getDemandLevel() { return demandLevel; }
        public void setDemandLevel(String demandLevel) { this.demandLevel = demandLevel; }

        public int getRecommendedPortions() { return recommendedPortions; }
        public void setRecommendedPortions(int recommendedPortions) { this.recommendedPortions = recommendedPortions; }

        public String getRationale() { return rationale; }
        public void setRationale(String rationale) { this.rationale = rationale; }
    }

    public AIDemandPredictionDto() {}

    public AIDemandPredictionDto(Long canteenId, String canteenName, 
                                 List<PredictionItem> predictions, 
                                 String vendorPreparationRecommendation) {
        this.canteenId = canteenId;
        this.canteenName = canteenName;
        this.predictions = predictions;
        this.vendorPreparationRecommendation = vendorPreparationRecommendation;
    }

    public Long getCanteenId() { return canteenId; }
    public void setCanteenId(Long canteenId) { this.canteenId = canteenId; }

    public String getCanteenName() { return canteenName; }
    public void setCanteenName(String canteenName) { this.canteenName = canteenName; }

    public List<PredictionItem> getPredictions() { return predictions; }
    public void setPredictions(List<PredictionItem> predictions) { this.predictions = predictions; }

    public String getVendorPreparationRecommendation() { return vendorPreparationRecommendation; }
    public void setVendorPreparationRecommendation(String vendorPreparationRecommendation) { this.vendorPreparationRecommendation = vendorPreparationRecommendation; }
}

package com.campusflow.dto;

import java.util.List;
import java.util.Map;

public class AIQueueIntelligenceDto {
    private Long canteenId;
    private String canteenName;
    private String peakPeriodWindow; // e.g. "12:45 PM – 1:15 PM"
    private String currentQueueLevel; // Low, Moderate, High, Critical
    private String estimatedWaitRange; // e.g. "11–14 minutes"
    private double averageMinutesPerToken;
    private Map<String, Integer> hourlyDistribution;
    private String smartRecommendation;

    public AIQueueIntelligenceDto() {}

    public AIQueueIntelligenceDto(Long canteenId, String canteenName, String peakPeriodWindow, 
                                  String currentQueueLevel, String estimatedWaitRange, 
                                  double averageMinutesPerToken, Map<String, Integer> hourlyDistribution, 
                                  String smartRecommendation) {
        this.canteenId = canteenId;
        this.canteenName = canteenName;
        this.peakPeriodWindow = peakPeriodWindow;
        this.currentQueueLevel = currentQueueLevel;
        this.estimatedWaitRange = estimatedWaitRange;
        this.averageMinutesPerToken = averageMinutesPerToken;
        this.hourlyDistribution = hourlyDistribution;
        this.smartRecommendation = smartRecommendation;
    }

    public Long getCanteenId() { return canteenId; }
    public void setCanteenId(Long canteenId) { this.canteenId = canteenId; }

    public String getCanteenName() { return canteenName; }
    public void setCanteenName(String canteenName) { this.canteenName = canteenName; }

    public String getPeakPeriodWindow() { return peakPeriodWindow; }
    public void setPeakPeriodWindow(String peakPeriodWindow) { this.peakPeriodWindow = peakPeriodWindow; }

    public String getCurrentQueueLevel() { return currentQueueLevel; }
    public void setCurrentQueueLevel(String currentQueueLevel) { this.currentQueueLevel = currentQueueLevel; }

    public String getEstimatedWaitRange() { return estimatedWaitRange; }
    public void setEstimatedWaitRange(String estimatedWaitRange) { this.estimatedWaitRange = estimatedWaitRange; }

    public double getAverageMinutesPerToken() { return averageMinutesPerToken; }
    public void setAverageMinutesPerToken(double averageMinutesPerToken) { this.averageMinutesPerToken = averageMinutesPerToken; }

    public Map<String, Integer> getHourlyDistribution() { return hourlyDistribution; }
    public void setHourlyDistribution(Map<String, Integer> hourlyDistribution) { this.hourlyDistribution = hourlyDistribution; }

    public String getSmartRecommendation() { return smartRecommendation; }
    public void setSmartRecommendation(String smartRecommendation) { this.smartRecommendation = smartRecommendation; }
}

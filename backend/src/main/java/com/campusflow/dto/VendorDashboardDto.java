package com.campusflow.dto;

import java.util.List;

public class VendorDashboardDto {
    private Long canteenId;
    private String canteenName;
    private String collegeName;
    private long todayTotalOrders;
    private long activeWaitingTokens;
    private long distributedOrdersCount;
    private double averageWaitMinutes;
    private TokenOrderDto currentNextToken;
    private List<TokenOrderDto> activeQueue;
    private AIHotSalesDto popularFood;
    private AIHotSalesDto popularSnacks;
    private AIDemandPredictionDto demandPrediction;
    private AIQueueIntelligenceDto queueIntelligence;
    private Integer totalDineCapacity;
    private Integer occupiedDineSeats;
    private Integer remainingDineSeats;

    public VendorDashboardDto() {}

    public Long getCanteenId() { return canteenId; }
    public void setCanteenId(Long canteenId) { this.canteenId = canteenId; }

    public String getCanteenName() { return canteenName; }
    public void setCanteenName(String canteenName) { this.canteenName = canteenName; }

    public String getCollegeName() { return collegeName; }
    public void setCollegeName(String collegeName) { this.collegeName = collegeName; }

    public long getTodayTotalOrders() { return todayTotalOrders; }
    public void setTodayTotalOrders(long todayTotalOrders) { this.todayTotalOrders = todayTotalOrders; }

    public long getActiveWaitingTokens() { return activeWaitingTokens; }
    public void setActiveWaitingTokens(long activeWaitingTokens) { this.activeWaitingTokens = activeWaitingTokens; }

    public long getDistributedOrdersCount() { return distributedOrdersCount; }
    public void setDistributedOrdersCount(long distributedOrdersCount) { this.distributedOrdersCount = distributedOrdersCount; }

    public double getAverageWaitMinutes() { return averageWaitMinutes; }
    public void setAverageWaitMinutes(double averageWaitMinutes) { this.averageWaitMinutes = averageWaitMinutes; }

    public TokenOrderDto getCurrentNextToken() { return currentNextToken; }
    public void setCurrentNextToken(TokenOrderDto currentNextToken) { this.currentNextToken = currentNextToken; }

    public List<TokenOrderDto> getActiveQueue() { return activeQueue; }
    public void setActiveQueue(List<TokenOrderDto> activeQueue) { this.activeQueue = activeQueue; }

    public AIHotSalesDto getPopularFood() { return popularFood; }
    public void setPopularFood(AIHotSalesDto popularFood) { this.popularFood = popularFood; }

    public AIHotSalesDto getPopularSnacks() { return popularSnacks; }
    public void setPopularSnacks(AIHotSalesDto popularSnacks) { this.popularSnacks = popularSnacks; }

    public AIDemandPredictionDto getDemandPrediction() { return demandPrediction; }
    public void setDemandPrediction(AIDemandPredictionDto demandPrediction) { this.demandPrediction = demandPrediction; }

    public AIQueueIntelligenceDto getQueueIntelligence() { return queueIntelligence; }
    public void setQueueIntelligence(AIQueueIntelligenceDto queueIntelligence) { this.queueIntelligence = queueIntelligence; }

    public Integer getTotalDineCapacity() { return totalDineCapacity; }
    public void setTotalDineCapacity(Integer totalDineCapacity) { this.totalDineCapacity = totalDineCapacity; }

    public Integer getOccupiedDineSeats() { return occupiedDineSeats; }
    public void setOccupiedDineSeats(Integer occupiedDineSeats) { this.occupiedDineSeats = occupiedDineSeats; }

    public Integer getRemainingDineSeats() { return remainingDineSeats; }
    public void setRemainingDineSeats(Integer remainingDineSeats) { this.remainingDineSeats = remainingDineSeats; }
}

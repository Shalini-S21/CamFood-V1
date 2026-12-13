package com.campusflow.dto;

import java.time.LocalDateTime;

public class QueueUpdateDto {
    private Long canteenId;
    private String eventType; // TOKEN_BOOKED, TOKEN_NEXT, TOKEN_DISTRIBUTED, TOKEN_CANCELLED, NO_SHOW_EXPIRED
    private Long currentNextTokenNumber;
    private Long remainingArrivalSeconds;
    private long activeQueueCount;
    private String estimatedWaitRange;
    private TokenOrderDto updatedToken;
    private LocalDateTime timestamp = LocalDateTime.now();

    public QueueUpdateDto() {}

    public QueueUpdateDto(Long canteenId, String eventType, Long currentNextTokenNumber, 
                          Long remainingArrivalSeconds, long activeQueueCount, 
                          String estimatedWaitRange, TokenOrderDto updatedToken) {
        this.canteenId = canteenId;
        this.eventType = eventType;
        this.currentNextTokenNumber = currentNextTokenNumber;
        this.remainingArrivalSeconds = remainingArrivalSeconds;
        this.activeQueueCount = activeQueueCount;
        this.estimatedWaitRange = estimatedWaitRange;
        this.updatedToken = updatedToken;
        this.timestamp = LocalDateTime.now();
    }

    public Long getCanteenId() { return canteenId; }
    public void setCanteenId(Long canteenId) { this.canteenId = canteenId; }

    public String getEventType() { return eventType; }
    public void setEventType(String eventType) { this.eventType = eventType; }

    public Long getCurrentNextTokenNumber() { return currentNextTokenNumber; }
    public void setCurrentNextTokenNumber(Long currentNextTokenNumber) { this.currentNextTokenNumber = currentNextTokenNumber; }

    public Long getRemainingArrivalSeconds() { return remainingArrivalSeconds; }
    public void setRemainingArrivalSeconds(Long remainingArrivalSeconds) { this.remainingArrivalSeconds = remainingArrivalSeconds; }

    public long getActiveQueueCount() { return activeQueueCount; }
    public void setActiveQueueCount(long activeQueueCount) { this.activeQueueCount = activeQueueCount; }

    public String getEstimatedWaitRange() { return estimatedWaitRange; }
    public void setEstimatedWaitRange(String estimatedWaitRange) { this.estimatedWaitRange = estimatedWaitRange; }

    public TokenOrderDto getUpdatedToken() { return updatedToken; }
    public void setUpdatedToken(TokenOrderDto updatedToken) { this.updatedToken = updatedToken; }

    public LocalDateTime getTimestamp() { return timestamp; }
    public void setTimestamp(LocalDateTime timestamp) { this.timestamp = timestamp; }
}

package com.campusflow.dto;

import com.campusflow.entity.TokenStatus;
import java.math.BigDecimal;
import java.time.LocalDateTime;

public class TokenOrderDto {
    private Long id;
    private Long tokenNumber;
    private Long canteenId;
    private String canteenName;
    private Long studentId;
    private String studentName;
    private String studentEmail;
    private Long foodItemId;
    private String foodName;
    private String foodCategory;
    private Integer quantity;
    private BigDecimal totalAmount;
    private TokenStatus status;
    private LocalDateTime calledAt;
    private LocalDateTime distributedAt;
    private LocalDateTime cancelledAt;
    private LocalDateTime createdAt;
    
    private Long peopleAhead;
    private String estimatedWait;
    private Long remainingArrivalSeconds; // For 2-minute no-show countdown when NEXT
    private Integer needDining; // 0 = Takeaway, 1 = Dine-In

    public TokenOrderDto() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getTokenNumber() { return tokenNumber; }
    public void setTokenNumber(Long tokenNumber) { this.tokenNumber = tokenNumber; }

    public Long getCanteenId() { return canteenId; }
    public void setCanteenId(Long canteenId) { this.canteenId = canteenId; }

    public String getCanteenName() { return canteenName; }
    public void setCanteenName(String canteenName) { this.canteenName = canteenName; }

    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }

    public String getStudentEmail() { return studentEmail; }
    public void setStudentEmail(String studentEmail) { this.studentEmail = studentEmail; }

    public Long getFoodItemId() { return foodItemId; }
    public void setFoodItemId(Long foodItemId) { this.foodItemId = foodItemId; }

    public String getFoodName() { return foodName; }
    public void setFoodName(String foodName) { this.foodName = foodName; }

    public String getFoodCategory() { return foodCategory; }
    public void setFoodCategory(String foodCategory) { this.foodCategory = foodCategory; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public BigDecimal getTotalAmount() { return totalAmount; }
    public void setTotalAmount(BigDecimal totalAmount) { this.totalAmount = totalAmount; }

    public TokenStatus getStatus() { return status; }
    public void setStatus(TokenStatus status) { this.status = status; }

    public LocalDateTime getCalledAt() { return calledAt; }
    public void setCalledAt(LocalDateTime calledAt) { this.calledAt = calledAt; }

    public LocalDateTime getDistributedAt() { return distributedAt; }
    public void setDistributedAt(LocalDateTime distributedAt) { this.distributedAt = distributedAt; }

    public LocalDateTime getCancelledAt() { return cancelledAt; }
    public void setCancelledAt(LocalDateTime cancelledAt) { this.cancelledAt = cancelledAt; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public Long getPeopleAhead() { return peopleAhead; }
    public void setPeopleAhead(Long peopleAhead) { this.peopleAhead = peopleAhead; }

    public String getEstimatedWait() { return estimatedWait; }
    public void setEstimatedWait(String estimatedWait) { this.estimatedWait = estimatedWait; }

    public Long getRemainingArrivalSeconds() { return remainingArrivalSeconds; }
    public void setRemainingArrivalSeconds(Long remainingArrivalSeconds) { this.remainingArrivalSeconds = remainingArrivalSeconds; }

    public Integer getNeedDining() { return needDining; }
    public void setNeedDining(Integer needDining) { this.needDining = needDining; }
}

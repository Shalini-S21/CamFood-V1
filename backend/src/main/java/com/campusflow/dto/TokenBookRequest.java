package com.campusflow.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

public class TokenBookRequest {

    @NotNull(message = "Canteen ID is required")
    private Long canteenId;

    @NotNull(message = "Food item ID is required")
    private Long foodItemId;

    @Positive(message = "Quantity must be at least 1")
    private Integer quantity = 1;

    private Integer needDining = 0; // 0 = Takeaway, 1 = Dine-In

    public TokenBookRequest() {}

    public TokenBookRequest(Long canteenId, Long foodItemId, Integer quantity) {
        this.canteenId = canteenId;
        this.foodItemId = foodItemId;
        this.quantity = quantity;
        this.needDining = 0;
    }

    public TokenBookRequest(Long canteenId, Long foodItemId, Integer quantity, Integer needDining) {
        this.canteenId = canteenId;
        this.foodItemId = foodItemId;
        this.quantity = quantity;
        this.needDining = needDining;
    }

    public Long getCanteenId() { return canteenId; }
    public void setCanteenId(Long canteenId) { this.canteenId = canteenId; }

    public Long getFoodItemId() { return foodItemId; }
    public void setFoodItemId(Long foodItemId) { this.foodItemId = foodItemId; }

    public Integer getQuantity() { return quantity; }
    public void setQuantity(Integer quantity) { this.quantity = quantity; }

    public Integer getNeedDining() { return needDining; }
    public void setNeedDining(Integer needDining) { this.needDining = needDining; }
}

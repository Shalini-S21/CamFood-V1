package com.campusflow.dto;

import com.campusflow.entity.FoodCategory;
import java.math.BigDecimal;

public class FoodItemDto {
    private Long id;
    private Long canteenId;
    private String canteenName;
    private String name;
    private FoodCategory category;
    private BigDecimal price;
    private Integer isAvailable;
    private String imageUrl;
    private String description;
    
    // Nutrition & Offer fields
    private Integer calories;
    private Double proteinGrams;
    private Integer isOffer;
    private Integer offerPercent;
    private BigDecimal discountedPrice;
    private Integer remainingStock;

    public FoodItemDto() {}

    public FoodItemDto(Long id, Long canteenId, String canteenName, String name, 
                       FoodCategory category, BigDecimal price, Integer isAvailable, 
                       String imageUrl, String description) {
        this.id = id;
        this.canteenId = canteenId;
        this.canteenName = canteenName;
        this.name = name;
        this.category = category;
        this.price = price;
        this.isAvailable = isAvailable;
        this.imageUrl = imageUrl;
        this.description = description;
    }

    public FoodItemDto(Long id, Long canteenId, String canteenName, String name, 
                       FoodCategory category, BigDecimal price, Integer isAvailable, 
                       String imageUrl, String description,
                       Integer calories, Double proteinGrams, Integer isOffer, 
                       Integer offerPercent, BigDecimal discountedPrice, Integer remainingStock) {
        this.id = id;
        this.canteenId = canteenId;
        this.canteenName = canteenName;
        this.name = name;
        this.category = category;
        this.price = price;
        this.isAvailable = isAvailable;
        this.imageUrl = imageUrl;
        this.description = description;
        this.calories = calories;
        this.proteinGrams = proteinGrams;
        this.isOffer = isOffer;
        this.offerPercent = offerPercent;
        this.discountedPrice = discountedPrice;
        this.remainingStock = remainingStock;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getCanteenId() { return canteenId; }
    public void setCanteenId(Long canteenId) { this.canteenId = canteenId; }

    public String getCanteenName() { return canteenName; }
    public void setCanteenName(String canteenName) { this.canteenName = canteenName; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public FoodCategory getCategory() { return category; }
    public void setCategory(FoodCategory category) { this.category = category; }

    public BigDecimal getPrice() { return price; }
    public void setPrice(BigDecimal price) { this.price = price; }

    public Integer getIsAvailable() { return isAvailable; }
    public void setIsAvailable(Integer isAvailable) { this.isAvailable = isAvailable; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public Integer getCalories() { return calories; }
    public void setCalories(Integer calories) { this.calories = calories; }

    public Double getProteinGrams() { return proteinGrams; }
    public void setProteinGrams(Double proteinGrams) { this.proteinGrams = proteinGrams; }

    public Integer getIsOffer() { return isOffer; }
    public void setIsOffer(Integer isOffer) { this.isOffer = isOffer; }

    public Integer getOfferPercent() { return offerPercent; }
    public void setOfferPercent(Integer offerPercent) { this.offerPercent = offerPercent; }

    public BigDecimal getDiscountedPrice() { return discountedPrice; }
    public void setDiscountedPrice(BigDecimal discountedPrice) { this.discountedPrice = discountedPrice; }

    public Integer getRemainingStock() { return remainingStock; }
    public void setRemainingStock(Integer remainingStock) { this.remainingStock = remainingStock; }
}

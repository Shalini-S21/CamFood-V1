package com.campusflow.dto;

import java.util.List;

public class StudentDashboardDto {
    private Long collegeId;
    private String collegeName;
    private String collegeCode;
    private List<CanteenDto> canteens;
    private AIHotSalesDto hotSaleFoods;
    private AIHotSalesDto hotSaleSnacks;
    private TokenOrderDto activeToken;
    private MLRecommendationDto mlRecommendations;

    public StudentDashboardDto() {}

    public StudentDashboardDto(Long collegeId, String collegeName, String collegeCode, 
                               List<CanteenDto> canteens, AIHotSalesDto hotSaleFoods, 
                               AIHotSalesDto hotSaleSnacks, TokenOrderDto activeToken,
                               MLRecommendationDto mlRecommendations) {
        this.collegeId = collegeId;
        this.collegeName = collegeName;
        this.collegeCode = collegeCode;
        this.canteens = canteens;
        this.hotSaleFoods = hotSaleFoods;
        this.hotSaleSnacks = hotSaleSnacks;
        this.activeToken = activeToken;
        this.mlRecommendations = mlRecommendations;
    }

    public Long getCollegeId() { return collegeId; }
    public void setCollegeId(Long collegeId) { this.collegeId = collegeId; }

    public String getCollegeName() { return collegeName; }
    public void setCollegeName(String collegeName) { this.collegeName = collegeName; }

    public String getCollegeCode() { return collegeCode; }
    public void setCollegeCode(String collegeCode) { this.collegeCode = collegeCode; }

    public List<CanteenDto> getCanteens() { return canteens; }
    public void setCanteens(List<CanteenDto> canteens) { this.canteens = canteens; }

    public AIHotSalesDto getHotSaleFoods() { return hotSaleFoods; }
    public void setHotSaleFoods(AIHotSalesDto hotSaleFoods) { this.hotSaleFoods = hotSaleFoods; }

    public AIHotSalesDto getHotSaleSnacks() { return hotSaleSnacks; }
    public void setHotSaleSnacks(AIHotSalesDto hotSaleSnacks) { this.hotSaleSnacks = hotSaleSnacks; }

    public TokenOrderDto getActiveToken() { return activeToken; }
    public void setActiveToken(TokenOrderDto activeToken) { this.activeToken = activeToken; }

    public MLRecommendationDto getMlRecommendations() { return mlRecommendations; }
    public void setMlRecommendations(MLRecommendationDto mlRecommendations) { this.mlRecommendations = mlRecommendations; }
}

package com.campusflow.dto;

import jakarta.validation.constraints.Size;

public class UpdateProfileRequest {

    @Size(max = 120, message = "Full name cannot exceed 120 characters")
    private String fullName;

    private Integer prefVegetarian;
    private Integer prefSpicy;
    private Integer prefSouthIndian;
    private Integer prefHealthy;
    private Integer prefBudget;

    public UpdateProfileRequest() {}

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public Integer getPrefVegetarian() { return prefVegetarian; }
    public void setPrefVegetarian(Integer prefVegetarian) { this.prefVegetarian = prefVegetarian; }

    public Integer getPrefSpicy() { return prefSpicy; }
    public void setPrefSpicy(Integer prefSpicy) { this.prefSpicy = prefSpicy; }

    public Integer getPrefSouthIndian() { return prefSouthIndian; }
    public void setPrefSouthIndian(Integer prefSouthIndian) { this.prefSouthIndian = prefSouthIndian; }

    public Integer getPrefHealthy() { return prefHealthy; }
    public void setPrefHealthy(Integer prefHealthy) { this.prefHealthy = prefHealthy; }

    public Integer getPrefBudget() { return prefBudget; }
    public void setPrefBudget(Integer prefBudget) { this.prefBudget = prefBudget; }
}

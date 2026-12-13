package com.campusflow.dto;

public class AIVendorDemandResponse {
    private String food_name;
    private Long canteen_id;
    private double predicted_quantity;

    public AIVendorDemandResponse() {
    }

    public AIVendorDemandResponse(String food_name, Long canteen_id, double predicted_quantity) {
        this.food_name = food_name;
        this.canteen_id = canteen_id;
        this.predicted_quantity = predicted_quantity;
    }

    public String getFood_name() {
        return food_name;
    }

    public void setFood_name(String food_name) {
        this.food_name = food_name;
    }

    public Long getCanteen_id() {
        return canteen_id;
    }

    public void setCanteen_id(Long canteen_id) {
        this.canteen_id = canteen_id;
    }

    public double getPredicted_quantity() {
        return predicted_quantity;
    }

    public void setPredicted_quantity(double predicted_quantity) {
        this.predicted_quantity = predicted_quantity;
    }
}

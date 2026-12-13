package com.campusflow.dto;

public class AIVendorDemandRequest {
    private String food_name;
    private Long canteen_id;
    private int day_of_week;
    private int month;
    private int day_of_month;
    private int is_weekend;
    private double lag_1;
    private double lag_7;
    private double rolling_7;

    public AIVendorDemandRequest() {
    }

    public AIVendorDemandRequest(String food_name, Long canteen_id, int day_of_week, int month, int day_of_month, int is_weekend, double lag_1, double lag_7, double rolling_7) {
        this.food_name = food_name;
        this.canteen_id = canteen_id;
        this.day_of_week = day_of_week;
        this.month = month;
        this.day_of_month = day_of_month;
        this.is_weekend = is_weekend;
        this.lag_1 = lag_1;
        this.lag_7 = lag_7;
        this.rolling_7 = rolling_7;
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

    public int getDay_of_week() {
        return day_of_week;
    }

    public void setDay_of_week(int day_of_week) {
        this.day_of_week = day_of_week;
    }

    public int getMonth() {
        return month;
    }

    public void setMonth(int month) {
        this.month = month;
    }

    public int getDay_of_month() {
        return day_of_month;
    }

    public void setDay_of_month(int day_of_month) {
        this.day_of_month = day_of_month;
    }

    public int getIs_weekend() {
        return is_weekend;
    }

    public void setIs_weekend(int is_weekend) {
        this.is_weekend = is_weekend;
    }

    public double getLag_1() {
        return lag_1;
    }

    public void setLag_1(double lag_1) {
        this.lag_1 = lag_1;
    }

    public double getLag_7() {
        return lag_7;
    }

    public void setLag_7(double lag_7) {
        this.lag_7 = lag_7;
    }

    public double getRolling_7() {
        return rolling_7;
    }

    public void setRolling_7(double rolling_7) {
        this.rolling_7 = rolling_7;
    }
}

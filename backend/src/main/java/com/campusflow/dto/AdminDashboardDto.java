package com.campusflow.dto;

import java.util.List;

public class AdminDashboardDto {
    private long totalColleges;
    private long totalCanteens;
    private long totalVendors;
    private long totalStudents;
    private long totalOrdersToday;
    private long activeTokensSystemWide;
    private List<CollegeOverview> colleges;

    public static class CollegeOverview {
        private Long collegeId;
        private String code;
        private String name;
        private String domain;
        private int canteenCount;
        private long studentCount;
        private long activeTokens;
        private List<CanteenDto> canteens;

        public CollegeOverview() {}

        public Long getCollegeId() { return collegeId; }
        public void setCollegeId(Long collegeId) { this.collegeId = collegeId; }

        public String getCode() { return code; }
        public void setCode(String code) { this.code = code; }

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }

        public String getDomain() { return domain; }
        public void setDomain(String domain) { this.domain = domain; }

        public int getCanteenCount() { return canteenCount; }
        public void setCanteenCount(int canteenCount) { this.canteenCount = canteenCount; }

        public long getStudentCount() { return studentCount; }
        public void setStudentCount(long studentCount) { this.studentCount = studentCount; }

        public long getActiveTokens() { return activeTokens; }
        public void setActiveTokens(long activeTokens) { this.activeTokens = activeTokens; }

        public List<CanteenDto> getCanteens() { return canteens; }
        public void setCanteens(List<CanteenDto> canteens) { this.canteens = canteens; }
    }

    public AdminDashboardDto() {}

    public long getTotalColleges() { return totalColleges; }
    public void setTotalColleges(long totalColleges) { this.totalColleges = totalColleges; }

    public long getTotalCanteens() { return totalCanteens; }
    public void setTotalCanteens(long totalCanteens) { this.totalCanteens = totalCanteens; }

    public long getTotalVendors() { return totalVendors; }
    public void setTotalVendors(long totalVendors) { this.totalVendors = totalVendors; }

    public long getTotalStudents() { return totalStudents; }
    public void setTotalStudents(long totalStudents) { this.totalStudents = totalStudents; }

    public long getTotalOrdersToday() { return totalOrdersToday; }
    public void setTotalOrdersToday(long totalOrdersToday) { this.totalOrdersToday = totalOrdersToday; }

    public long getActiveTokensSystemWide() { return activeTokensSystemWide; }
    public void setActiveTokensSystemWide(long activeTokensSystemWide) { this.activeTokensSystemWide = activeTokensSystemWide; }

    public List<CollegeOverview> getColleges() { return colleges; }
    public void setColleges(List<CollegeOverview> colleges) { this.colleges = colleges; }
}

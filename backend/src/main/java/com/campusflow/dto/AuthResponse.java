package com.campusflow.dto;

import com.campusflow.entity.UserRole;

public class AuthResponse {
    private String token;
    private String type = "Bearer";
    private Long id;
    private String fullName;
    private String email;
    private UserRole role;
    private Long collegeId;
    private String collegeName;
    private String collegeCode;
    private Long assignedCanteenId;
    private String assignedCanteenName;

    public AuthResponse() {}

    public AuthResponse(String token, Long id, String fullName, String email, UserRole role, 
                        Long collegeId, String collegeName, String collegeCode, 
                        Long assignedCanteenId, String assignedCanteenName) {
        this.token = token;
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.role = role;
        this.collegeId = collegeId;
        this.collegeName = collegeName;
        this.collegeCode = collegeCode;
        this.assignedCanteenId = assignedCanteenId;
        this.assignedCanteenName = assignedCanteenName;
    }

    public String getToken() { return token; }
    public void setToken(String token) { this.token = token; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public UserRole getRole() { return role; }
    public void setRole(UserRole role) { this.role = role; }

    public Long getCollegeId() { return collegeId; }
    public void setCollegeId(Long collegeId) { this.collegeId = collegeId; }

    public String getCollegeName() { return collegeName; }
    public void setCollegeName(String collegeName) { this.collegeName = collegeName; }

    public String getCollegeCode() { return collegeCode; }
    public void setCollegeCode(String collegeCode) { this.collegeCode = collegeCode; }

    public Long getAssignedCanteenId() { return assignedCanteenId; }
    public void setAssignedCanteenId(Long assignedCanteenId) { this.assignedCanteenId = assignedCanteenId; }

    public String getAssignedCanteenName() { return assignedCanteenName; }
    public void setAssignedCanteenName(String assignedCanteenName) { this.assignedCanteenName = assignedCanteenName; }
}

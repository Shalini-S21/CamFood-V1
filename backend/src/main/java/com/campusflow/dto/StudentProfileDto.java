package com.campusflow.dto;

public class StudentProfileDto {

    private Long id;
    private String fullName;
    private String email;
    private Long collegeId;
    private String collegeName;
    private String collegeCode;
    private Integer prefVegetarian;
    private Integer prefSpicy;
    private Integer prefSouthIndian;
    private Integer prefHealthy;
    private Integer prefBudget;

    public StudentProfileDto() {}

    public StudentProfileDto(Long id, String fullName, String email, Long collegeId, 
                             String collegeName, String collegeCode, Integer prefVegetarian, 
                             Integer prefSpicy, Integer prefSouthIndian, Integer prefHealthy, 
                             Integer prefBudget) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.collegeId = collegeId;
        this.collegeName = collegeName;
        this.collegeCode = collegeCode;
        this.prefVegetarian = prefVegetarian;
        this.prefSpicy = prefSpicy;
        this.prefSouthIndian = prefSouthIndian;
        this.prefHealthy = prefHealthy;
        this.prefBudget = prefBudget;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public Long getCollegeId() { return collegeId; }
    public void setCollegeId(Long collegeId) { this.collegeId = collegeId; }

    public String getCollegeName() { return collegeName; }
    public void setCollegeName(String collegeName) { this.collegeName = collegeName; }

    public String getCollegeCode() { return collegeCode; }
    public void setCollegeCode(String collegeCode) { this.collegeCode = collegeCode; }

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

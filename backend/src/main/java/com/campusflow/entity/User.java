package com.campusflow.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "full_name", nullable = false, length = 120)
    private String fullName;

    @Column(nullable = false, unique = true, length = 120)
    private String email;

    @Column(name = "password_hash", nullable = false, length = 255)
    private String passwordHash;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private UserRole role;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "college_id")
    private College college;

    @Column(name = "pref_vegetarian")
    private Integer prefVegetarian = 1;

    @Column(name = "pref_spicy")
    private Integer prefSpicy = 1;

    @Column(name = "pref_south_indian")
    private Integer prefSouthIndian = 1;

    @Column(name = "pref_healthy")
    private Integer prefHealthy = 1;

    @Column(name = "pref_budget")
    private Integer prefBudget = 1;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public User() {}

    public User(String fullName, String email, String passwordHash, UserRole role, College college) {
        this.fullName = fullName;
        this.email = email;
        this.passwordHash = passwordHash;
        this.role = role;
        this.college = college;
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getFullName() { return fullName; }
    public void setFullName(String fullName) { this.fullName = fullName; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }

    public UserRole getRole() { return role; }
    public void setRole(UserRole role) { this.role = role; }

    public College getCollege() { return college; }
    public void setCollege(College college) { this.college = college; }

    public Integer getPrefVegetarian() { return prefVegetarian != null ? prefVegetarian : 1; }
    public void setPrefVegetarian(Integer prefVegetarian) { this.prefVegetarian = prefVegetarian; }

    public Integer getPrefSpicy() { return prefSpicy != null ? prefSpicy : 1; }
    public void setPrefSpicy(Integer prefSpicy) { this.prefSpicy = prefSpicy; }

    public Integer getPrefSouthIndian() { return prefSouthIndian != null ? prefSouthIndian : 1; }
    public void setPrefSouthIndian(Integer prefSouthIndian) { this.prefSouthIndian = prefSouthIndian; }

    public Integer getPrefHealthy() { return prefHealthy != null ? prefHealthy : 1; }
    public void setPrefHealthy(Integer prefHealthy) { this.prefHealthy = prefHealthy; }

    public Integer getPrefBudget() { return prefBudget != null ? prefBudget : 1; }
    public void setPrefBudget(Integer prefBudget) { this.prefBudget = prefBudget; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}

package com.campusflow.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "canteens")
public class Canteen {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "college_id", nullable = false)
    private College college;

    @Column(nullable = false, length = 120)
    private String name;

    @Column(name = "location_desc", length = 255)
    private String locationDesc;

    @OneToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "vendor_user_id", unique = true)
    private User vendor;

    @Column(name = "total_dine_capacity")
    private Integer totalDineCapacity = 60;

    @Column(name = "occupied_dine_seats")
    private Integer occupiedDineSeats = 0;

    @Column(name = "is_active", nullable = false)
    private Integer isActive = 1;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt = LocalDateTime.now();

    public Canteen() {}

    public Canteen(College college, String name, String locationDesc, User vendor) {
        this.college = college;
        this.name = name;
        this.locationDesc = locationDesc;
        this.vendor = vendor;
        this.isActive = 1;
        this.createdAt = LocalDateTime.now();
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public College getCollege() { return college; }
    public void setCollege(College college) { this.college = college; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getLocationDesc() { return locationDesc; }
    public void setLocationDesc(String locationDesc) { this.locationDesc = locationDesc; }

    public User getVendor() { return vendor; }
    public void setVendor(User vendor) { this.vendor = vendor; }

    public Integer getTotalDineCapacity() { return totalDineCapacity; }
    public void setTotalDineCapacity(Integer totalDineCapacity) { this.totalDineCapacity = totalDineCapacity; }

    public Integer getOccupiedDineSeats() { return occupiedDineSeats; }
    public void setOccupiedDineSeats(Integer occupiedDineSeats) { this.occupiedDineSeats = occupiedDineSeats; }

    public int getRemainingDineSeats() {
        int cap = (totalDineCapacity != null) ? totalDineCapacity : 60;
        int occ = (occupiedDineSeats != null) ? occupiedDineSeats : 0;
        return Math.max(0, cap - occ);
    }

    public Integer getIsActive() { return isActive; }
    public void setIsActive(Integer isActive) { this.isActive = isActive; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}

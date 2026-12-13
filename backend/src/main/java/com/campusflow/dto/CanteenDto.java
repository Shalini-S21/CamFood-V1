package com.campusflow.dto;

public class CanteenDto {
    private Long id;
    private Long collegeId;
    private String collegeName;
    private String collegeCode;
    private String name;
    private String locationDesc;
    private Long vendorUserId;
    private String vendorName;
    private long activeTokenCount;
    private String queueStatus; // LOW, MODERATE, HIGH
    private String estimatedWaitRange; // e.g. "11-14 mins"
    private boolean available;
    private Integer totalDineCapacity;
    private Integer occupiedDineSeats;
    private Integer remainingDineSeats;

    public CanteenDto() {}

    public CanteenDto(Long id, Long collegeId, String collegeName, String collegeCode, 
                      String name, String locationDesc, Long vendorUserId, String vendorName, 
                      long activeTokenCount, String queueStatus, String estimatedWaitRange, boolean available) {
        this.id = id;
        this.collegeId = collegeId;
        this.collegeName = collegeName;
        this.collegeCode = collegeCode;
        this.name = name;
        this.locationDesc = locationDesc;
        this.vendorUserId = vendorUserId;
        this.vendorName = vendorName;
        this.activeTokenCount = activeTokenCount;
        this.queueStatus = queueStatus;
        this.estimatedWaitRange = estimatedWaitRange;
        this.available = available;
        this.totalDineCapacity = 60;
        this.occupiedDineSeats = 0;
        this.remainingDineSeats = 60;
    }

    public CanteenDto(Long id, Long collegeId, String collegeName, String collegeCode, 
                      String name, String locationDesc, Long vendorUserId, String vendorName, 
                      long activeTokenCount, String queueStatus, String estimatedWaitRange, boolean available,
                      Integer totalDineCapacity, Integer occupiedDineSeats, Integer remainingDineSeats) {
        this.id = id;
        this.collegeId = collegeId;
        this.collegeName = collegeName;
        this.collegeCode = collegeCode;
        this.name = name;
        this.locationDesc = locationDesc;
        this.vendorUserId = vendorUserId;
        this.vendorName = vendorName;
        this.activeTokenCount = activeTokenCount;
        this.queueStatus = queueStatus;
        this.estimatedWaitRange = estimatedWaitRange;
        this.available = available;
        this.totalDineCapacity = totalDineCapacity;
        this.occupiedDineSeats = occupiedDineSeats;
        this.remainingDineSeats = remainingDineSeats;
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Long getCollegeId() { return collegeId; }
    public void setCollegeId(Long collegeId) { this.collegeId = collegeId; }

    public String getCollegeName() { return collegeName; }
    public void setCollegeName(String collegeName) { this.collegeName = collegeName; }

    public String getCollegeCode() { return collegeCode; }
    public void setCollegeCode(String collegeCode) { this.collegeCode = collegeCode; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getLocationDesc() { return locationDesc; }
    public void setLocationDesc(String locationDesc) { this.locationDesc = locationDesc; }

    public Long getVendorUserId() { return vendorUserId; }
    public void setVendorUserId(Long vendorUserId) { this.vendorUserId = vendorUserId; }

    public String getVendorName() { return vendorName; }
    public void setVendorName(String vendorName) { this.vendorName = vendorName; }

    public long getActiveTokenCount() { return activeTokenCount; }
    public void setActiveTokenCount(long activeTokenCount) { this.activeTokenCount = activeTokenCount; }

    public String getQueueStatus() { return queueStatus; }
    public void setQueueStatus(String queueStatus) { this.queueStatus = queueStatus; }

    public String getEstimatedWaitRange() { return estimatedWaitRange; }
    public void setEstimatedWaitRange(String estimatedWaitRange) { this.estimatedWaitRange = estimatedWaitRange; }

    public boolean isAvailable() { return available; }
    public void setAvailable(boolean available) { this.available = available; }

    public Integer getTotalDineCapacity() { return totalDineCapacity; }
    public void setTotalDineCapacity(Integer totalDineCapacity) { this.totalDineCapacity = totalDineCapacity; }

    public Integer getOccupiedDineSeats() { return occupiedDineSeats; }
    public void setOccupiedDineSeats(Integer occupiedDineSeats) { this.occupiedDineSeats = occupiedDineSeats; }

    public Integer getRemainingDineSeats() { return remainingDineSeats; }
    public void setRemainingDineSeats(Integer remainingDineSeats) { this.remainingDineSeats = remainingDineSeats; }
}

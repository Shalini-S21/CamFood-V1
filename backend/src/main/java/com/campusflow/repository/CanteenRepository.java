package com.campusflow.repository;

import com.campusflow.entity.Canteen;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CanteenRepository extends JpaRepository<Canteen, Long> {
    List<Canteen> findByCollegeIdAndIsActive(Long collegeId, Integer isActive);
    List<Canteen> findByCollegeId(Long collegeId);
    Optional<Canteen> findByVendorId(Long vendorId);
}

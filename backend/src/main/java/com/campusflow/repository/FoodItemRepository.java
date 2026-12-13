package com.campusflow.repository;

import com.campusflow.entity.FoodCategory;
import com.campusflow.entity.FoodItem;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface FoodItemRepository extends JpaRepository<FoodItem, Long> {
    List<FoodItem> findByCanteenId(Long canteenId);
    List<FoodItem> findByCanteenIdAndIsAvailable(Long canteenId, Integer isAvailable);
    List<FoodItem> findByCanteenIdAndCategory(Long canteenId, FoodCategory category);
}

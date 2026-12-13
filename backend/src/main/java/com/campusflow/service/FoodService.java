package com.campusflow.service;

import com.campusflow.dto.FoodItemDto;
import com.campusflow.entity.Canteen;
import com.campusflow.entity.FoodItem;
import com.campusflow.exception.ResourceNotFoundException;
import com.campusflow.exception.UnauthorizedException;
import com.campusflow.repository.CanteenRepository;
import com.campusflow.repository.FoodItemRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class FoodService {

    private final FoodItemRepository foodItemRepository;
    private final CanteenRepository canteenRepository;

    public FoodService(FoodItemRepository foodItemRepository, CanteenRepository canteenRepository) {
        this.foodItemRepository = foodItemRepository;
        this.canteenRepository = canteenRepository;
    }

    @Transactional(readOnly = true)
    public List<FoodItemDto> getFoodsForVendor(Long vendorUserId) {
        Canteen canteen = canteenRepository.findByVendorId(vendorUserId)
                .orElseThrow(() -> new UnauthorizedException("Vendor has no assigned canteen"));
        return foodItemRepository.findByCanteenId(canteen.getId())
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public FoodItemDto addFood(Long vendorUserId, FoodItemDto dto) {
        Canteen canteen = canteenRepository.findByVendorId(vendorUserId)
                .orElseThrow(() -> new UnauthorizedException("Vendor has no assigned canteen"));

        FoodItem item = new FoodItem(
                canteen,
                dto.getName(),
                dto.getCategory(),
                dto.getPrice(),
                dto.getIsAvailable() != null ? dto.getIsAvailable() : 1,
                dto.getDescription()
        );
        item.setImageUrl(dto.getImageUrl());
        if (dto.getCalories() != null) item.setCalories(dto.getCalories());
        if (dto.getProteinGrams() != null) item.setProteinGrams(dto.getProteinGrams());
        if (dto.getIsOffer() != null) item.setIsOffer(dto.getIsOffer());
        if (dto.getOfferPercent() != null) item.setOfferPercent(dto.getOfferPercent());
        if (dto.getDiscountedPrice() != null) {
            item.setDiscountedPrice(dto.getDiscountedPrice());
        } else if (dto.getOfferPercent() != null && dto.getOfferPercent() > 0 && dto.getPrice() != null) {
            double disc = dto.getPrice().doubleValue() * (1.0 - (dto.getOfferPercent() / 100.0));
            item.setDiscountedPrice(java.math.BigDecimal.valueOf(Math.round(disc * 100.0) / 100.0));
        }
        if (dto.getRemainingStock() != null) item.setRemainingStock(dto.getRemainingStock());

        FoodItem saved = foodItemRepository.save(item);
        return mapToDto(saved);
    }

    @Transactional
    public FoodItemDto updateFood(Long vendorUserId, Long foodId, FoodItemDto dto) {
        FoodItem item = foodItemRepository.findById(foodId)
                .orElseThrow(() -> new ResourceNotFoundException("Food item not found"));

        verifyVendorOwnsFood(vendorUserId, item);

        item.setName(dto.getName());
        item.setCategory(dto.getCategory());
        item.setPrice(dto.getPrice());
        if (dto.getIsAvailable() != null) {
            item.setIsAvailable(dto.getIsAvailable());
        }
        item.setDescription(dto.getDescription());
        item.setImageUrl(dto.getImageUrl());
        if (dto.getCalories() != null) item.setCalories(dto.getCalories());
        if (dto.getProteinGrams() != null) item.setProteinGrams(dto.getProteinGrams());
        if (dto.getIsOffer() != null) item.setIsOffer(dto.getIsOffer());
        if (dto.getOfferPercent() != null) item.setOfferPercent(dto.getOfferPercent());
        if (dto.getDiscountedPrice() != null) {
            item.setDiscountedPrice(dto.getDiscountedPrice());
        } else if (dto.getOfferPercent() != null && dto.getOfferPercent() > 0 && dto.getPrice() != null) {
            double disc = dto.getPrice().doubleValue() * (1.0 - (dto.getOfferPercent() / 100.0));
            item.setDiscountedPrice(java.math.BigDecimal.valueOf(Math.round(disc * 100.0) / 100.0));
        } else if (dto.getIsOffer() != null && dto.getIsOffer() == 0) {
            item.setDiscountedPrice(null);
            item.setOfferPercent(0);
        }
        if (dto.getRemainingStock() != null) item.setRemainingStock(dto.getRemainingStock());
        item.setUpdatedAt(LocalDateTime.now());

        FoodItem saved = foodItemRepository.save(item);
        return mapToDto(saved);
    }

    @Transactional
    public FoodItemDto toggleAvailability(Long vendorUserId, Long foodId) {
        FoodItem item = foodItemRepository.findById(foodId)
                .orElseThrow(() -> new ResourceNotFoundException("Food item not found"));

        verifyVendorOwnsFood(vendorUserId, item);

        item.setIsAvailable(item.getIsAvailable() == 1 ? 0 : 1);
        item.setUpdatedAt(LocalDateTime.now());
        FoodItem saved = foodItemRepository.save(item);
        return mapToDto(saved);
    }

    @Transactional(readOnly = true)
    public List<FoodItemDto> getSpecialOffersByCollege(Long collegeId) {
        return foodItemRepository.findAll().stream()
                .filter(f -> f.getCanteen().getCollege().getId().equals(collegeId) && f.getIsOffer() != null && f.getIsOffer() == 1 && f.getIsAvailable() == 1)
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional
    public void deleteFood(Long vendorUserId, Long foodId) {
        FoodItem item = foodItemRepository.findById(foodId)
                .orElseThrow(() -> new ResourceNotFoundException("Food item not found"));

        verifyVendorOwnsFood(vendorUserId, item);

        foodItemRepository.delete(item);
    }

    private void verifyVendorOwnsFood(Long vendorUserId, FoodItem foodItem) {
        Canteen canteen = canteenRepository.findByVendorId(vendorUserId)
                .orElseThrow(() -> new UnauthorizedException("Vendor has no assigned canteen"));

        if (!canteen.getId().equals(foodItem.getCanteen().getId())) {
            throw new UnauthorizedException("Forbidden: You cannot modify food items belonging to another canteen");
        }
    }

    public FoodItemDto mapToDto(FoodItem item) {
        return new FoodItemDto(
                item.getId(),
                item.getCanteen().getId(),
                item.getCanteen().getName(),
                item.getName(),
                item.getCategory(),
                item.getPrice(),
                item.getIsAvailable(),
                item.getImageUrl(),
                item.getDescription(),
                item.getCalories(),
                item.getProteinGrams(),
                item.getIsOffer(),
                item.getOfferPercent(),
                item.getDiscountedPrice(),
                item.getRemainingStock()
        );
    }
}

package com.campusflow.service;

import com.campusflow.ai.QueueIntelligenceService;
import com.campusflow.ai.SalesIntelligenceService;
import com.campusflow.dto.*;
import com.campusflow.entity.*;
import com.campusflow.exception.ResourceNotFoundException;
import com.campusflow.exception.UnauthorizedException;
import com.campusflow.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentService {

    private final UserRepository userRepository;
    private final CanteenRepository canteenRepository;
    private final FoodItemRepository foodItemRepository;
    private final TokenOrderRepository tokenOrderRepository;
    private final TokenService tokenService;
    private final SalesIntelligenceService salesIntelligenceService;
    private final QueueIntelligenceService queueIntelligenceService;
    private final MLRecommendationService mlRecommendationService;

    public StudentService(UserRepository userRepository,
                          CanteenRepository canteenRepository,
                          FoodItemRepository foodItemRepository,
                          TokenOrderRepository tokenOrderRepository,
                          TokenService tokenService,
                          SalesIntelligenceService salesIntelligenceService,
                          QueueIntelligenceService queueIntelligenceService,
                          MLRecommendationService mlRecommendationService) {
        this.userRepository = userRepository;
        this.canteenRepository = canteenRepository;
        this.foodItemRepository = foodItemRepository;
        this.tokenOrderRepository = tokenOrderRepository;
        this.tokenService = tokenService;
        this.salesIntelligenceService = salesIntelligenceService;
        this.queueIntelligenceService = queueIntelligenceService;
        this.mlRecommendationService = mlRecommendationService;
    }

    @Transactional(readOnly = true)
    public StudentDashboardDto getStudentDashboard(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        if (student.getCollege() == null) {
            throw new UnauthorizedException("Student is not assigned to any college");
        }

        Long collegeId = student.getCollege().getId();
        String collegeName = student.getCollege().getName();
        String collegeCode = student.getCollege().getCode();

        // Dynamically fetch ONLY the canteens belonging to student's college
        List<CanteenDto> canteens = getCanteensForCollege(collegeId);

        // Daily Hot-Sale Food & Snacks for this College
        AIHotSalesDto hotFoods = salesIntelligenceService.getDailyHotSaleRankingsByCollege(collegeId, FoodCategory.FOOD);
        AIHotSalesDto hotSnacks = salesIntelligenceService.getDailyHotSaleRankingsByCollege(collegeId, FoodCategory.SNACK);

        // Student's Active Token
        TokenOrderDto activeToken = tokenService.getActiveTokenForStudent(studentId).orElse(null);

        // ML Personalized Recommendations
        MLRecommendationDto mlRecommendations = mlRecommendationService.getPersonalizedRecommendations(studentId, collegeId);

        return new StudentDashboardDto(collegeId, collegeName, collegeCode, canteens, hotFoods, hotSnacks, activeToken, mlRecommendations);
    }

    @Transactional(readOnly = true)
    public MLRecommendationDto getRecommendations(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        return mlRecommendationService.getPersonalizedRecommendations(studentId, student.getCollege().getId());
    }

    @Transactional(readOnly = true)
    public List<CanteenDto> getCollegeCanteens(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
        return getCanteensForCollege(student.getCollege().getId());
    }

    @Transactional(readOnly = true)
    public List<FoodItemDto> getCanteenMenu(Long studentId, Long canteenId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Canteen canteen = canteenRepository.findById(canteenId)
                .orElseThrow(() -> new ResourceNotFoundException("Canteen not found"));

        // College Isolation Check: Cannot view another college's canteen menu
        if (!canteen.getCollege().getId().equals(student.getCollege().getId())) {
            throw new UnauthorizedException("Access Denied: You cannot view canteens of other colleges.");
        }

        return foodItemRepository.findByCanteenId(canteenId).stream()
                .map(this::mapFoodToDto)
                .collect(Collectors.toList());
    }

    private List<CanteenDto> getCanteensForCollege(Long collegeId) {
        List<Canteen> canteens = canteenRepository.findByCollegeIdAndIsActive(collegeId, 1);
        return canteens.stream().map(c -> {
            long activeCount = tokenOrderRepository.countByCanteenIdAndStatusIn(
                    c.getId(), Arrays.asList(TokenStatus.WAITING, TokenStatus.NEXT));

            String queueStatus = activeCount <= 3 ? "LOW" : activeCount <= 8 ? "MODERATE" : "HIGH";
            String estWait = queueIntelligenceService.calculateEstimatedWaitRange(activeCount);
            String vendorName = c.getVendor() != null ? c.getVendor().getFullName() : "Assigned Vendor";

            return new CanteenDto(
                    c.getId(),
                    c.getCollege().getId(),
                    c.getCollege().getName(),
                    c.getCollege().getCode(),
                    c.getName(),
                    c.getLocationDesc(),
                    c.getVendor() != null ? c.getVendor().getId() : null,
                    vendorName,
                    activeCount,
                    queueStatus,
                    estWait,
                    c.getIsActive() == 1,
                    c.getTotalDineCapacity() != null ? c.getTotalDineCapacity() : 60,
                    c.getOccupiedDineSeats() != null ? c.getOccupiedDineSeats() : 0,
                    c.getRemainingDineSeats()
            );
        }).collect(Collectors.toList());
    }

    private FoodItemDto mapFoodToDto(FoodItem item) {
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

    @Transactional(readOnly = true)
    public StudentProfileDto getStudentProfile(Long studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Long collegeId = student.getCollege() != null ? student.getCollege().getId() : null;
        String collegeName = student.getCollege() != null ? student.getCollege().getName() : "";
        String collegeCode = student.getCollege() != null ? student.getCollege().getCode() : "";

        return new StudentProfileDto(
                student.getId(),
                student.getFullName(),
                student.getEmail(),
                collegeId,
                collegeName,
                collegeCode,
                student.getPrefVegetarian(),
                student.getPrefSpicy(),
                student.getPrefSouthIndian(),
                student.getPrefHealthy(),
                student.getPrefBudget()
        );
    }

    @Transactional
    public StudentProfileDto updateStudentProfile(Long studentId, UpdateProfileRequest request) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        if (request.getFullName() != null && !request.getFullName().trim().isEmpty()) {
            student.setFullName(request.getFullName().trim());
        }

        if (request.getPrefVegetarian() != null) {
            student.setPrefVegetarian(request.getPrefVegetarian());
        }
        if (request.getPrefSpicy() != null) {
            student.setPrefSpicy(request.getPrefSpicy());
        }
        if (request.getPrefSouthIndian() != null) {
            student.setPrefSouthIndian(request.getPrefSouthIndian());
        }
        if (request.getPrefHealthy() != null) {
            student.setPrefHealthy(request.getPrefHealthy());
        }
        if (request.getPrefBudget() != null) {
            student.setPrefBudget(request.getPrefBudget());
        }

        User updated = userRepository.save(student);

        Long collegeId = updated.getCollege() != null ? updated.getCollege().getId() : null;
        String collegeName = updated.getCollege() != null ? updated.getCollege().getName() : "";
        String collegeCode = updated.getCollege() != null ? updated.getCollege().getCode() : "";

        return new StudentProfileDto(
                updated.getId(),
                updated.getFullName(),
                updated.getEmail(),
                collegeId,
                collegeName,
                collegeCode,
                updated.getPrefVegetarian(),
                updated.getPrefSpicy(),
                updated.getPrefSouthIndian(),
                updated.getPrefHealthy(),
                updated.getPrefBudget()
        );
    }
}

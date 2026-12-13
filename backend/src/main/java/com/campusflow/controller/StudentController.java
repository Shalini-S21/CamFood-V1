package com.campusflow.controller;

import com.campusflow.dto.*;
import com.campusflow.security.CustomUserDetails;
import com.campusflow.service.StudentService;
import com.campusflow.service.TokenService;
import com.campusflow.service.FoodService;
import com.campusflow.service.MLRecommendationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/student")
@Tag(name = "Student Operations", description = "Student dashboard, college-isolated canteens, order tracking, and ML recommendations")
public class StudentController {

    private final StudentService studentService;
    private final TokenService tokenService;
    private final MLRecommendationService mlRecommendationService;
    private final FoodService foodService;

    public StudentController(StudentService studentService,
                             TokenService tokenService,
                             MLRecommendationService mlRecommendationService,
                             FoodService foodService) {
        this.studentService = studentService;
        this.tokenService = tokenService;
        this.mlRecommendationService = mlRecommendationService;
        this.foodService = foodService;
    }

    @GetMapping("/dashboard")
    @Operation(summary = "Get student dashboard: canteens, hot foods, hot snacks, active token, and ML recommendations")
    public ResponseEntity<ApiResponse<StudentDashboardDto>> getDashboard(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        StudentDashboardDto dashboard = studentService.getStudentDashboard(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.ok(dashboard));
    }

    @GetMapping("/recommendations")
    @Operation(summary = "Get personalized ML food recommendations for student")
    public ResponseEntity<ApiResponse<MLRecommendationDto>> getRecommendations(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        MLRecommendationDto recommendations = studentService.getRecommendations(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.ok(recommendations));
    }

    @GetMapping("/canteens")
    @Operation(summary = "Get all active canteens belonging to the student's college")
    public ResponseEntity<ApiResponse<List<CanteenDto>>> getCollegeCanteens(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        List<CanteenDto> canteens = studentService.getCollegeCanteens(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.ok(canteens));
    }

    @GetMapping("/canteens/{canteenId}/foods")
    @Operation(summary = "Get food menu for a specific college canteen")
    public ResponseEntity<ApiResponse<List<FoodItemDto>>> getCanteenMenu(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long canteenId) {
        List<FoodItemDto> menu = studentService.getCanteenMenu(userDetails.getId(), canteenId);
        return ResponseEntity.ok(ApiResponse.ok(menu));
    }

    @GetMapping("/tokens/active")
    @Operation(summary = "Get student's current active token (WAITING or NEXT)")
    public ResponseEntity<ApiResponse<TokenOrderDto>> getActiveToken(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        TokenOrderDto token = tokenService.getActiveTokenForStudent(userDetails.getId()).orElse(null);
        return ResponseEntity.ok(ApiResponse.ok(token));
    }

    @GetMapping("/orders")
    @Operation(summary = "Get all historical and active orders for logged in student")
    public ResponseEntity<ApiResponse<List<TokenOrderDto>>> getOrders(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        List<TokenOrderDto> history = tokenService.getStudentOrderHistory(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.ok(history));
    }

    @GetMapping("/profile")
    @Operation(summary = "Get student profile and food preferences")
    public ResponseEntity<ApiResponse<StudentProfileDto>> getProfile(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        StudentProfileDto profile = studentService.getStudentProfile(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.ok(profile));
    }

    @GetMapping("/offers")
    @Operation(summary = "Get all active flash clearance offers for foods in student's college")
    public ResponseEntity<ApiResponse<List<FoodItemDto>>> getOffers(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        List<FoodItemDto> offers = foodService.getSpecialOffersByCollege(userDetails.getCollegeId());
        return ResponseEntity.ok(ApiResponse.ok(offers));
    }

    @PutMapping("/profile")
    @Operation(summary = "Update student profile and food taste preferences")
    public ResponseEntity<ApiResponse<StudentProfileDto>> updateProfile(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestBody UpdateProfileRequest request) {
        StudentProfileDto updated = studentService.updateStudentProfile(userDetails.getId(), request);
        return ResponseEntity.ok(ApiResponse.ok("Profile and preferences updated successfully", updated));
    }
}

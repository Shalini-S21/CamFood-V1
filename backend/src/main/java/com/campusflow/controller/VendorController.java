package com.campusflow.controller;

import com.campusflow.dto.*;
import com.campusflow.security.CustomUserDetails;
import com.campusflow.service.FoodService;
import com.campusflow.service.TokenService;
import com.campusflow.service.VendorService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/vendor")
@Tag(name = "Vendor Operations", description = "Vendor canteen queue processing, food CRUD, and history")
public class VendorController {

    private final VendorService vendorService;
    private final TokenService tokenService;
    private final FoodService foodService;

    public VendorController(VendorService vendorService, TokenService tokenService, FoodService foodService) {
        this.vendorService = vendorService;
        this.tokenService = tokenService;
        this.foodService = foodService;
    }

    @GetMapping("/dashboard")
    @Operation(summary = "Get vendor canteen dashboard metrics, queue and AI insights")
    public ResponseEntity<ApiResponse<VendorDashboardDto>> getDashboard(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        VendorDashboardDto dashboard = vendorService.getVendorDashboard(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.ok(dashboard));
    }

    @GetMapping("/tokens/active")
    @Operation(summary = "Get active tokens for vendor's assigned canteen in FCFS order")
    public ResponseEntity<ApiResponse<List<TokenOrderDto>>> getActiveQueue(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        Long canteenId = vendorService.getAssignedCanteen(userDetails.getId()).getId();
        List<TokenOrderDto> queue = tokenService.getActiveQueueForCanteen(canteenId);
        return ResponseEntity.ok(ApiResponse.ok(queue));
    }

    @PostMapping("/tokens/{id}/distributed")
    @Operation(summary = "Mark token as DISTRIBUTED (serves student and elevates next WAITING token)")
    public ResponseEntity<ApiResponse<TokenOrderDto>> markDistributed(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id) {
        TokenOrderDto dto = tokenService.markDistributed(userDetails.getId(), id);
        return ResponseEntity.ok(ApiResponse.ok("Order marked as DISTRIBUTED", dto));
    }

    @PostMapping("/tokens/{id}/no-show")
    @Operation(summary = "Cancel NEXT token due to 2-minute no-show arrival expiration")
    public ResponseEntity<ApiResponse<TokenOrderDto>> markNoShow(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id) {
        TokenOrderDto dto = tokenService.markNoShow(userDetails.getId(), id);
        return ResponseEntity.ok(ApiResponse.ok("Token marked as No-Show CANCELLED", dto));
    }

    @GetMapping("/orders/history")
    @Operation(summary = "Get distributed and cancelled order history for vendor's canteen")
    public ResponseEntity<ApiResponse<List<TokenOrderDto>>> getOrderHistory(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        Long canteenId = vendorService.getAssignedCanteen(userDetails.getId()).getId();
        List<TokenOrderDto> history = tokenService.getCanteenOrderHistory(canteenId);
        return ResponseEntity.ok(ApiResponse.ok(history));
    }

    // Food Management Endpoints
    @GetMapping("/foods")
    @Operation(summary = "Get all food and snack items in vendor's canteen")
    public ResponseEntity<ApiResponse<List<FoodItemDto>>> getFoods(
            @AuthenticationPrincipal CustomUserDetails userDetails) {
        List<FoodItemDto> foods = foodService.getFoodsForVendor(userDetails.getId());
        return ResponseEntity.ok(ApiResponse.ok(foods));
    }

    @PostMapping("/foods")
    @Operation(summary = "Add a new food or snack item to vendor's canteen")
    public ResponseEntity<ApiResponse<FoodItemDto>> addFood(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody FoodItemDto dto) {
        FoodItemDto created = foodService.addFood(userDetails.getId(), dto);
        return ResponseEntity.ok(ApiResponse.ok("Food item created", created));
    }

    @PutMapping("/foods/{id}")
    @Operation(summary = "Update food item details")
    public ResponseEntity<ApiResponse<FoodItemDto>> updateFood(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id,
            @Valid @RequestBody FoodItemDto dto) {
        FoodItemDto updated = foodService.updateFood(userDetails.getId(), id, dto);
        return ResponseEntity.ok(ApiResponse.ok("Food item updated", updated));
    }

    @PatchMapping("/foods/{id}/availability")
    @Operation(summary = "Toggle food item availability (Available / Unavailable)")
    public ResponseEntity<ApiResponse<FoodItemDto>> toggleAvailability(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id) {
        FoodItemDto toggled = foodService.toggleAvailability(userDetails.getId(), id);
        return ResponseEntity.ok(ApiResponse.ok("Availability updated", toggled));
    }

    @DeleteMapping("/foods/{id}")
    @Operation(summary = "Delete food item from canteen")
    public ResponseEntity<ApiResponse<Void>> deleteFood(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id) {
        foodService.deleteFood(userDetails.getId(), id);
        return ResponseEntity.ok(ApiResponse.ok("Food item deleted successfully", null));
    }

    @PutMapping("/dining-capacity")
    @Operation(summary = "Update total dining capacity seats for vendor's canteen")
    public ResponseEntity<ApiResponse<Integer>> updateDiningCapacity(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam(required = false) Integer totalCapacity,
            @RequestBody(required = false) java.util.Map<String, Object> body) {
        Integer cap = totalCapacity;
        if (cap == null && body != null) {
            Object val = body.get("totalDineCapacity");
            if (val == null) val = body.get("totalCapacity");
            if (val instanceof Number num) {
                cap = num.intValue();
            } else if (val != null) {
                cap = Integer.parseInt(val.toString());
            }
        }
        if (cap == null) cap = 60;
        var updated = vendorService.updateDiningCapacity(userDetails.getId(), cap);
        return ResponseEntity.ok(ApiResponse.ok("Dining capacity updated", updated.getTotalDineCapacity()));
    }
}

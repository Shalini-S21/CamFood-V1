package com.campusflow.controller;

import com.campusflow.ai.DemandPredictionService;
import com.campusflow.ai.QueueIntelligenceService;
import com.campusflow.ai.SalesIntelligenceService;
import com.campusflow.dto.AIDemandPredictionDto;
import com.campusflow.dto.AIHotSalesDto;
import com.campusflow.dto.AIQueueIntelligenceDto;
import com.campusflow.dto.ApiResponse;
import com.campusflow.entity.FoodCategory;
import com.campusflow.security.CustomUserDetails;
import com.campusflow.service.VendorService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@Tag(name = "AI Intelligence", description = "AI Hot-Sale, Demand Prediction, and Queue Intelligence APIs")
public class AIController {

    private final SalesIntelligenceService salesIntelligenceService;
    private final DemandPredictionService demandPredictionService;
    private final QueueIntelligenceService queueIntelligenceService;
    private final VendorService vendorService;

    public AIController(SalesIntelligenceService salesIntelligenceService,
                        DemandPredictionService demandPredictionService,
                        QueueIntelligenceService queueIntelligenceService,
                        VendorService vendorService) {
        this.salesIntelligenceService = salesIntelligenceService;
        this.demandPredictionService = demandPredictionService;
        this.queueIntelligenceService = queueIntelligenceService;
        this.vendorService = vendorService;
    }

    @GetMapping("/hot-sales")
    @Operation(summary = "Get daily top 3 hot-sale items for food or snacks")
    public ResponseEntity<ApiResponse<AIHotSalesDto>> getHotSales(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam(defaultValue = "FOOD") FoodCategory category,
            @RequestParam(required = false) Long canteenId) {
        
        Long targetCanteenId = canteenId;
        if (targetCanteenId == null && userDetails.getRole().name().equals("VENDOR")) {
            targetCanteenId = vendorService.getAssignedCanteen(userDetails.getId()).getId();
        }

        AIHotSalesDto result;
        if (targetCanteenId != null) {
            result = salesIntelligenceService.getDailyHotSaleRankingsByCanteen(targetCanteenId, category);
        } else {
            result = salesIntelligenceService.getDailyHotSaleRankingsByCollege(userDetails.getCollegeId(), category);
        }

        return ResponseEntity.ok(ApiResponse.ok(result));
    }

    @GetMapping("/demand-prediction")
    @Operation(summary = "Get AI predicted demand and preparation portion recommendations")
    public ResponseEntity<ApiResponse<AIDemandPredictionDto>> getDemandPrediction(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam(required = false) Long canteenId) {
        Long targetCanteenId = canteenId;
        if (targetCanteenId == null && userDetails.getRole().name().equals("VENDOR")) {
            targetCanteenId = vendorService.getAssignedCanteen(userDetails.getId()).getId();
        }
        if (targetCanteenId == null) {
            targetCanteenId = 1L; // Fallback
        }

        AIDemandPredictionDto prediction = demandPredictionService.predictDemand(targetCanteenId);
        return ResponseEntity.ok(ApiResponse.ok(prediction));
    }

    @GetMapping("/queue-insights")
    @Operation(summary = "Get AI Queue pattern, peak period window, and dynamic waiting intelligence")
    public ResponseEntity<ApiResponse<AIQueueIntelligenceDto>> getQueueInsights(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam(required = false) Long canteenId) {
        Long targetCanteenId = canteenId;
        if (targetCanteenId == null && userDetails.getRole().name().equals("VENDOR")) {
            targetCanteenId = vendorService.getAssignedCanteen(userDetails.getId()).getId();
        }
        if (targetCanteenId == null) {
            targetCanteenId = 1L;
        }

        AIQueueIntelligenceDto insights = queueIntelligenceService.analyzeQueue(targetCanteenId);
        return ResponseEntity.ok(ApiResponse.ok(insights));
    }
}

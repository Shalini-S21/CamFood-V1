package com.campusflow.service;

import com.campusflow.ai.DemandPredictionService;
import com.campusflow.ai.QueueIntelligenceService;
import com.campusflow.ai.SalesIntelligenceService;
import com.campusflow.dto.VendorDashboardDto;
import com.campusflow.dto.TokenOrderDto;
import com.campusflow.entity.Canteen;
import com.campusflow.entity.FoodCategory;
import com.campusflow.entity.TokenOrder;
import com.campusflow.entity.TokenStatus;
import com.campusflow.exception.UnauthorizedException;
import com.campusflow.repository.CanteenRepository;
import com.campusflow.repository.TokenOrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

@Service
public class VendorService {

    private final CanteenRepository canteenRepository;
    private final TokenOrderRepository tokenOrderRepository;
    private final TokenService tokenService;
    private final SalesIntelligenceService salesIntelligenceService;
    private final DemandPredictionService demandPredictionService;
    private final QueueIntelligenceService queueIntelligenceService;

    public VendorService(CanteenRepository canteenRepository,
                         TokenOrderRepository tokenOrderRepository,
                         TokenService tokenService,
                         SalesIntelligenceService salesIntelligenceService,
                         DemandPredictionService demandPredictionService,
                         QueueIntelligenceService queueIntelligenceService) {
        this.canteenRepository = canteenRepository;
        this.tokenOrderRepository = tokenOrderRepository;
        this.tokenService = tokenService;
        this.salesIntelligenceService = salesIntelligenceService;
        this.demandPredictionService = demandPredictionService;
        this.queueIntelligenceService = queueIntelligenceService;
    }

    @Transactional(readOnly = true)
    public VendorDashboardDto getVendorDashboard(Long vendorUserId) {
        Canteen canteen = canteenRepository.findByVendorId(vendorUserId)
                .orElseThrow(() -> new UnauthorizedException("Vendor has no assigned canteen"));

        VendorDashboardDto dto = new VendorDashboardDto();
        dto.setCanteenId(canteen.getId());
        dto.setCanteenName(canteen.getName());
        dto.setCollegeName(canteen.getCollege() != null ? canteen.getCollege().getName() : "College");

        List<TokenOrderDto> activeQueue = tokenService.getActiveQueueForCanteen(canteen.getId());
        dto.setActiveQueue(activeQueue);

        long waitingCount = activeQueue.stream()
                .filter(t -> t.getStatus() == TokenStatus.WAITING)
                .count();
        dto.setActiveWaitingTokens(waitingCount);

        Optional<TokenOrder> nextToken = tokenOrderRepository.findFirstByCanteenIdAndStatusOrderByIdAsc(
                canteen.getId(), TokenStatus.NEXT);
        dto.setCurrentNextToken(nextToken.map(tokenService::mapToDto).orElse(null));

        long distributedCount = tokenOrderRepository.findByCanteenIdOrderByCreatedAtDesc(canteen.getId()).stream()
                .filter(t -> t.getStatus() == TokenStatus.DISTRIBUTED)
                .count();
        dto.setDistributedOrdersCount(distributedCount);
        dto.setTodayTotalOrders(distributedCount + activeQueue.size());
        dto.setAverageWaitMinutes(2.5);

        // AI Modules
        dto.setPopularFood(salesIntelligenceService.getDailyHotSaleRankingsByCanteen(canteen.getId(), FoodCategory.FOOD));
        dto.setPopularSnacks(salesIntelligenceService.getDailyHotSaleRankingsByCanteen(canteen.getId(), FoodCategory.SNACK));
        dto.setDemandPrediction(demandPredictionService.predictDemand(canteen.getId()));
        dto.setQueueIntelligence(queueIntelligenceService.analyzeQueue(canteen.getId()));

        // Dining Capacity
        dto.setTotalDineCapacity(canteen.getTotalDineCapacity() != null ? canteen.getTotalDineCapacity() : 60);
        dto.setOccupiedDineSeats(canteen.getOccupiedDineSeats() != null ? canteen.getOccupiedDineSeats() : 0);
        dto.setRemainingDineSeats(canteen.getRemainingDineSeats());

        return dto;
    }

    @Transactional
    public Canteen updateDiningCapacity(Long vendorUserId, Integer totalCapacity) {
        Canteen canteen = canteenRepository.findByVendorId(vendorUserId)
                .orElseThrow(() -> new UnauthorizedException("Vendor has no assigned canteen"));

        canteen.setTotalDineCapacity(totalCapacity != null && totalCapacity > 0 ? totalCapacity : 60);
        return canteenRepository.save(canteen);
    }

    @Transactional(readOnly = true)
    public Canteen getAssignedCanteen(Long vendorUserId) {
        return canteenRepository.findByVendorId(vendorUserId)
                .orElseThrow(() -> new UnauthorizedException("Vendor is not associated with any canteen"));
    }
}

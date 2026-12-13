package com.campusflow.ai;

import com.campusflow.dto.AIQueueIntelligenceDto;
import com.campusflow.entity.Canteen;
import com.campusflow.entity.TokenStatus;
import com.campusflow.exception.ResourceNotFoundException;
import com.campusflow.repository.CanteenRepository;
import com.campusflow.repository.TokenOrderRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class QueueIntelligenceService {

    private final CanteenRepository canteenRepository;
    private final TokenOrderRepository tokenOrderRepository;

    public QueueIntelligenceService(CanteenRepository canteenRepository,
                                   TokenOrderRepository tokenOrderRepository) {
        this.canteenRepository = canteenRepository;
        this.tokenOrderRepository = tokenOrderRepository;
    }

    @Transactional(readOnly = true)
    public AIQueueIntelligenceDto analyzeQueue(Long canteenId) {
        Canteen canteen = canteenRepository.findById(canteenId)
                .orElseThrow(() -> new ResourceNotFoundException("Canteen not found with id: " + canteenId));

        long activeTokens = tokenOrderRepository.countByCanteenIdAndStatusIn(
                canteenId, Arrays.asList(TokenStatus.WAITING, TokenStatus.NEXT));

        double avgMinsPerToken = 2.5; // Average kitchen dispatch speed in minutes
        String queueLevel;
        String waitRange;

        if (activeTokens <= 3) {
            queueLevel = "Low";
            waitRange = "2–5 minutes";
        } else if (activeTokens <= 8) {
            queueLevel = "Moderate";
            waitRange = "6–10 minutes";
        } else if (activeTokens <= 15) {
            queueLevel = "High";
            waitRange = "11–14 minutes";
        } else {
            queueLevel = "Critical";
            int minWait = (int) (activeTokens * 2.2);
            int maxWait = (int) (activeTokens * 2.8);
            waitRange = minWait + "–" + maxWait + " minutes";
        }

        // Hourly distribution breakdown (live from today)
        LocalDateTime startOfDay = LocalDateTime.now().withHour(0).withMinute(0).withSecond(0).withNano(0);
        List<Object[]> hourlyData = tokenOrderRepository.findHourlyDistributionByCanteen(canteenId, startOfDay);
        
        Map<String, Integer> hourly = new LinkedHashMap<>();
        // Initialize default hours 9 AM to 4 PM
        for (int i = 9; i <= 16; i++) {
            hourly.put(String.format("%02d:00", i), 0);
        }

        int maxOrders = 0;
        String peakHour = "12";
        for (Object[] row : hourlyData) {
            String hourStr = (String) row[0];
            Long count = ((Number) row[1]).longValue();
            hourly.put(hourStr + ":00", count.intValue());
            
            if (count > maxOrders) {
                maxOrders = count.intValue();
                peakHour = hourStr;
            }
        }

        // Peak Period Window Analysis based on max hour
        int peakHourInt = Integer.parseInt(peakHour);
        String amPm = peakHourInt >= 12 ? "PM" : "AM";
        int displayHour = peakHourInt > 12 ? peakHourInt - 12 : (peakHourInt == 0 ? 12 : peakHourInt);
        String peakWindow = String.format("%d:00 %s – %d:59 %s", displayHour, amPm, displayHour, amPm);

        String smartRecommendation = String.format(
                "Peak Period: %s. Current queue is %s with %d tokens waiting. Estimated wait: %s. Recommend batching high-demand orders.",
                peakWindow, queueLevel, activeTokens, waitRange
        );

        return new AIQueueIntelligenceDto(
                canteen.getId(),
                canteen.getName(),
                peakWindow,
                queueLevel,
                waitRange,
                avgMinsPerToken,
                hourly,
                smartRecommendation
        );
    }

    public String calculateEstimatedWaitRange(long tokensAhead) {
        if (tokensAhead <= 0) {
            return "Immediate (Next)";
        } else if (tokensAhead <= 2) {
            return "3–6 minutes";
        } else if (tokensAhead <= 4) {
            return "11–14 minutes";
        } else if (tokensAhead <= 8) {
            return "15–20 minutes";
        } else {
            long min = tokensAhead * 2;
            long max = tokensAhead * 3;
            return min + "–" + max + " minutes";
        }
    }
}

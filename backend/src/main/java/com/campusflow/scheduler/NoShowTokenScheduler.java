package com.campusflow.scheduler;

import com.campusflow.entity.TokenOrder;
import com.campusflow.entity.TokenStatus;
import com.campusflow.repository.TokenOrderRepository;
import com.campusflow.service.TokenService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;

@Component
public class NoShowTokenScheduler {

    private static final Logger logger = LoggerFactory.getLogger(NoShowTokenScheduler.class);

    private final TokenOrderRepository tokenOrderRepository;
    private final TokenService tokenService;

    public NoShowTokenScheduler(TokenOrderRepository tokenOrderRepository, TokenService tokenService) {
        this.tokenOrderRepository = tokenOrderRepository;
        this.tokenService = tokenService;
    }

    /**
     * Runs every 5 seconds to inspect active NEXT tokens.
     * If 120 seconds have elapsed since called_at and student hasn't shown up:
     * - Marks token CANCELLED
     * - Elevates earliest WAITING token to NEXT
     * - Starts its 2-minute arrival window
     * - Publishes WebSocket event
     */
    @Scheduled(fixedRate = 5000)
    @Transactional
    public void processExpiredNextTokens() {
        LocalDateTime expiryThreshold = LocalDateTime.now().minusSeconds(120);
        List<TokenOrder> expiredTokens = tokenOrderRepository.findByStatusAndCalledAtBefore(
                TokenStatus.NEXT, expiryThreshold);

        for (TokenOrder token : expiredTokens) {
            logger.warn("2-MINUTE NO-SHOW RULE TRIGGERED: Token #{} at Canteen {} exceeded 2 minutes arrival window. Auto-cancelling.",
                    token.getTokenNumber(), token.getCanteen().getName());

            token.setStatus(TokenStatus.CANCELLED);
            token.setCancelledAt(LocalDateTime.now());
            TokenOrder saved = tokenOrderRepository.save(token);

            // Release dining seat if was dining
            if (token.getNeedDining() != null && token.getNeedDining() == 1) {
                var canteen = token.getCanteen();
                canteen.setOccupiedDineSeats(Math.max(0, (canteen.getOccupiedDineSeats() != null ? canteen.getOccupiedDineSeats() : 1) - 1));
                tokenOrderRepository.save(token); // cascade or flush
            }

            // Elevate the next waiting student
            tokenService.promoteNextWaitingToken(token.getCanteen().getId());

            // Real-time broadcast
            tokenService.broadcastQueueState(token.getCanteen().getId(), "NO_SHOW_EXPIRED", tokenService.mapToDto(saved));
        }
    }
}

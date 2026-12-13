package com.campusflow.service;

import com.campusflow.ai.QueueIntelligenceService;
import com.campusflow.dto.QueueUpdateDto;
import com.campusflow.dto.TokenBookRequest;
import com.campusflow.dto.TokenOrderDto;
import com.campusflow.entity.*;
import com.campusflow.exception.InvalidOperationException;
import com.campusflow.exception.ResourceNotFoundException;
import com.campusflow.exception.UnauthorizedException;
import com.campusflow.repository.*;
import com.campusflow.websocket.WebSocketTokenPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Isolation;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Duration;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class TokenService {

    private final TokenOrderRepository tokenOrderRepository;
    private final CanteenRepository canteenRepository;
    private final FoodItemRepository foodItemRepository;
    private final UserRepository userRepository;
    private final WebSocketTokenPublisher webSocketPublisher;
    private final QueueIntelligenceService queueIntelligenceService;

    public TokenService(TokenOrderRepository tokenOrderRepository,
                        CanteenRepository canteenRepository,
                        FoodItemRepository foodItemRepository,
                        UserRepository userRepository,
                        WebSocketTokenPublisher webSocketPublisher,
                        QueueIntelligenceService queueIntelligenceService) {
        this.tokenOrderRepository = tokenOrderRepository;
        this.canteenRepository = canteenRepository;
        this.foodItemRepository = foodItemRepository;
        this.userRepository = userRepository;
        this.webSocketPublisher = webSocketPublisher;
        this.queueIntelligenceService = queueIntelligenceService;
    }

    /**
     * Concurrency-safe FCFS token booking per canteen.
     */
    @Transactional(isolation = Isolation.SERIALIZABLE)
    public TokenOrderDto bookToken(Long studentId, TokenBookRequest request) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Canteen canteen = canteenRepository.findById(request.getCanteenId())
                .orElseThrow(() -> new ResourceNotFoundException("Canteen not found"));

        // College Isolation Check: Student must belong to same college as Canteen
        if (student.getCollege() == null || !student.getCollege().getId().equals(canteen.getCollege().getId())) {
            throw new UnauthorizedException("Forbidden: You can only book tokens at canteens belonging to your college (" 
                    + (student.getCollege() != null ? student.getCollege().getName() : "None") + ")");
        }

        FoodItem foodItem = foodItemRepository.findById(request.getFoodItemId())
                .orElseThrow(() -> new ResourceNotFoundException("Food item not found"));

        if (!foodItem.getCanteen().getId().equals(canteen.getId())) {
            throw new InvalidOperationException("Food item does not belong to the selected canteen");
        }

        if (foodItem.getIsAvailable() != 1) {
            throw new InvalidOperationException("Sorry, '" + foodItem.getName() + "' is currently UNAVAILABLE.");
        }

        int qty = request.getQuantity() != null && request.getQuantity() > 0 ? request.getQuantity() : 1;
        
        // Use offer discounted price if food item is on active offer
        BigDecimal unitPrice = (foodItem.getIsOffer() != null && foodItem.getIsOffer() == 1 && foodItem.getDiscountedPrice() != null)
                ? foodItem.getDiscountedPrice()
                : foodItem.getPrice();
        BigDecimal totalAmount = unitPrice.multiply(BigDecimal.valueOf(qty));

        // Dining Capacity Check & Decrement
        int needDining = (request.getNeedDining() != null && request.getNeedDining() == 1) ? 1 : 0;
        if (needDining == 1) {
            if (canteen.getRemainingDineSeats() <= 0) {
                throw new InvalidOperationException("No place of dining available. Canteen dining is currently full. Please order as Takeaway.");
            }
            canteen.setOccupiedDineSeats((canteen.getOccupiedDineSeats() != null ? canteen.getOccupiedDineSeats() : 0) + 1);
            canteenRepository.save(canteen);
        }

        // Remaining Stock Decrement
        if (foodItem.getRemainingStock() != null && foodItem.getRemainingStock() > 0) {
            foodItem.setRemainingStock(Math.max(0, foodItem.getRemainingStock() - qty));
            if (foodItem.getRemainingStock() == 0) {
                foodItem.setIsAvailable(0);
            }
            foodItemRepository.save(foodItem);
        }

        // FCFS Token Number Generation per Canteen
        Long currentMax = tokenOrderRepository.findMaxTokenNumberByCanteenId(canteen.getId());
        Long nextTokenNumber = currentMax + 1;

        TokenOrder tokenOrder = new TokenOrder(nextTokenNumber, canteen, student, foodItem, qty, totalAmount);
        tokenOrder.setNeedDining(needDining);

        // Check if there is already an active NEXT token in this canteen
        Optional<TokenOrder> existingNext = tokenOrderRepository.findFirstByCanteenIdAndStatusOrderByIdAsc(canteen.getId(), TokenStatus.NEXT);
        if (existingNext.isEmpty()) {
            // Queue is empty, this token becomes NEXT immediately
            tokenOrder.setStatus(TokenStatus.NEXT);
            tokenOrder.setCalledAt(LocalDateTime.now());
        } else {
            tokenOrder.setStatus(TokenStatus.WAITING);
        }

        TokenOrder saved = tokenOrderRepository.save(tokenOrder);

        TokenOrderDto dto = mapToDto(saved);

        // Broadcast real-time update
        broadcastQueueState(canteen.getId(), "TOKEN_BOOKED", dto);

        return dto;
    }

    /**
     * Student cancels their own active token.
     */
    @Transactional
    public TokenOrderDto cancelToken(Long studentId, Long tokenId) {
        TokenOrder token = tokenOrderRepository.findById(tokenId)
                .orElseThrow(() -> new ResourceNotFoundException("Token not found"));

        if (!token.getStudent().getId().equals(studentId)) {
            throw new UnauthorizedException("You are not authorized to cancel this token");
        }

        if (token.getStatus() == TokenStatus.DISTRIBUTED) {
            throw new InvalidOperationException("Cannot cancel an already distributed token");
        }
        if (token.getStatus() == TokenStatus.CANCELLED) {
            throw new InvalidOperationException("Token is already cancelled");
        }

        boolean wasNext = (token.getStatus() == TokenStatus.NEXT);
        token.setStatus(TokenStatus.CANCELLED);
        token.setCancelledAt(LocalDateTime.now());
        TokenOrder saved = tokenOrderRepository.save(token);

        // Release dining seat if was dining
        if (token.getNeedDining() != null && token.getNeedDining() == 1) {
            Canteen canteen = token.getCanteen();
            canteen.setOccupiedDineSeats(Math.max(0, (canteen.getOccupiedDineSeats() != null ? canteen.getOccupiedDineSeats() : 1) - 1));
            canteenRepository.save(canteen);
        }

        if (wasNext) {
            promoteNextWaitingToken(token.getCanteen().getId());
        }

        TokenOrderDto dto = mapToDto(saved);
        broadcastQueueState(token.getCanteen().getId(), "TOKEN_CANCELLED", dto);
        return dto;
    }

    /**
     * Vendor marks token as DISTRIBUTED.
     */
    @Transactional
    public TokenOrderDto markDistributed(Long vendorUserId, Long tokenId) {
        TokenOrder token = tokenOrderRepository.findById(tokenId)
                .orElseThrow(() -> new ResourceNotFoundException("Token not found"));

        verifyVendorOwnsCanteen(vendorUserId, token.getCanteen().getId());

        if (token.getStatus() == TokenStatus.DISTRIBUTED) {
            throw new InvalidOperationException("Token is already marked as DISTRIBUTED");
        }
        if (token.getStatus() == TokenStatus.CANCELLED) {
            throw new InvalidOperationException("Cannot distribute a CANCELLED token");
        }

        token.setStatus(TokenStatus.DISTRIBUTED);
        token.setDistributedAt(LocalDateTime.now());
        TokenOrder saved = tokenOrderRepository.save(token);

        // Release dining seat upon food collection
        if (token.getNeedDining() != null && token.getNeedDining() == 1) {
            Canteen canteen = token.getCanteen();
            canteen.setOccupiedDineSeats(Math.max(0, (canteen.getOccupiedDineSeats() != null ? canteen.getOccupiedDineSeats() : 1) - 1));
            canteenRepository.save(canteen);
        }

        // Promote the next waiting token to NEXT
        promoteNextWaitingToken(token.getCanteen().getId());

        TokenOrderDto dto = mapToDto(saved);
        broadcastQueueState(token.getCanteen().getId(), "TOKEN_DISTRIBUTED", dto);
        return dto;
    }

    /**
     * Vendor cancels token due to 2-minute no-show.
     */
    @Transactional
    public TokenOrderDto markNoShow(Long vendorUserId, Long tokenId) {
        TokenOrder token = tokenOrderRepository.findById(tokenId)
                .orElseThrow(() -> new ResourceNotFoundException("Token not found"));

        verifyVendorOwnsCanteen(vendorUserId, token.getCanteen().getId());

        token.setStatus(TokenStatus.CANCELLED);
        token.setCancelledAt(LocalDateTime.now());
        TokenOrder saved = tokenOrderRepository.save(token);

        // Release dining seat if was dining
        if (token.getNeedDining() != null && token.getNeedDining() == 1) {
            Canteen canteen = token.getCanteen();
            canteen.setOccupiedDineSeats(Math.max(0, (canteen.getOccupiedDineSeats() != null ? canteen.getOccupiedDineSeats() : 1) - 1));
            canteenRepository.save(canteen);
        }

        promoteNextWaitingToken(token.getCanteen().getId());

        TokenOrderDto dto = mapToDto(saved);
        broadcastQueueState(token.getCanteen().getId(), "NO_SHOW_CANCELLED", dto);
        return dto;
    }

    /**
     * Promotes earliest WAITING token to NEXT and starts its 2-minute arrival window.
     */
    @Transactional
    public Optional<TokenOrder> promoteNextWaitingToken(Long canteenId) {
        Optional<TokenOrder> nextWaiting = tokenOrderRepository.findFirstByCanteenIdAndStatusOrderByIdAsc(
                canteenId, TokenStatus.WAITING);

        if (nextWaiting.isPresent()) {
            TokenOrder token = nextWaiting.get();
            token.setStatus(TokenStatus.NEXT);
            token.setCalledAt(LocalDateTime.now());
            TokenOrder promoted = tokenOrderRepository.save(token);
            return Optional.of(promoted);
        }
        return Optional.empty();
    }

    @Transactional(readOnly = true)
    public Optional<TokenOrderDto> getActiveTokenForStudent(Long studentId) {
        return tokenOrderRepository.findFirstByStudentIdAndStatusInOrderByCreatedAtDesc(
                studentId, Arrays.asList(TokenStatus.WAITING, TokenStatus.NEXT))
                .map(this::mapToDto);
    }

    @Transactional(readOnly = true)
    public List<TokenOrderDto> getActiveQueueForCanteen(Long canteenId) {
        return tokenOrderRepository.findByCanteenIdAndStatusInOrderByIdAsc(
                canteenId, Arrays.asList(TokenStatus.NEXT, TokenStatus.WAITING))
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<TokenOrderDto> getStudentOrderHistory(Long studentId) {
        return tokenOrderRepository.findByStudentIdOrderByCreatedAtDesc(studentId)
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<TokenOrderDto> getCanteenOrderHistory(Long canteenId) {
        return tokenOrderRepository.findByCanteenIdOrderByCreatedAtDesc(canteenId)
                .stream()
                .map(this::mapToDto)
                .collect(Collectors.toList());
    }

    private void verifyVendorOwnsCanteen(Long vendorUserId, Long canteenId) {
        Canteen canteen = canteenRepository.findByVendorId(vendorUserId)
                .orElseThrow(() -> new UnauthorizedException("You are not associated with any canteen"));
        if (!canteen.getId().equals(canteenId)) {
            throw new UnauthorizedException("Forbidden: You cannot modify tokens outside your assigned canteen");
        }
    }

    public TokenOrderDto mapToDto(TokenOrder token) {
        TokenOrderDto dto = new TokenOrderDto();
        dto.setId(token.getId());
        dto.setTokenNumber(token.getTokenNumber());
        dto.setCanteenId(token.getCanteen().getId());
        dto.setCanteenName(token.getCanteen().getName());
        dto.setStudentId(token.getStudent().getId());
        dto.setStudentName(token.getStudent().getFullName());
        dto.setStudentEmail(token.getStudent().getEmail());
        dto.setFoodItemId(token.getFoodItem().getId());
        dto.setFoodName(token.getFoodItem().getName());
        dto.setFoodCategory(token.getFoodItem().getCategory().name());
        dto.setQuantity(token.getQuantity());
        dto.setTotalAmount(token.getTotalAmount());
        dto.setNeedDining(token.getNeedDining());
        dto.setStatus(token.getStatus());
        dto.setCalledAt(token.getCalledAt());
        dto.setDistributedAt(token.getDistributedAt());
        dto.setCancelledAt(token.getCancelledAt());
        dto.setCreatedAt(token.getCreatedAt());

        // Dynamic queue calculations
        if (token.getStatus() == TokenStatus.WAITING || token.getStatus() == TokenStatus.NEXT) {
            long ahead = tokenOrderRepository.countTokensAhead(token.getCanteen().getId(), token.getId());
            dto.setPeopleAhead(ahead);
            dto.setEstimatedWait(queueIntelligenceService.calculateEstimatedWaitRange(ahead));

            if (token.getStatus() == TokenStatus.NEXT && token.getCalledAt() != null) {
                long elapsed = Duration.between(token.getCalledAt(), LocalDateTime.now()).getSeconds();
                long remaining = Math.max(0, 120 - elapsed);
                dto.setRemainingArrivalSeconds(remaining);
            }
        } else {
            dto.setPeopleAhead(0L);
            dto.setEstimatedWait("0 mins");
        }

        return dto;
    }

    public void broadcastQueueState(Long canteenId, String eventType, TokenOrderDto updatedToken) {
        long activeCount = tokenOrderRepository.countByCanteenIdAndStatusIn(
                canteenId, Arrays.asList(TokenStatus.WAITING, TokenStatus.NEXT));
        Optional<TokenOrder> nextToken = tokenOrderRepository.findFirstByCanteenIdAndStatusOrderByIdAsc(
                canteenId, TokenStatus.NEXT);

        Long nextNum = nextToken.map(TokenOrder::getTokenNumber).orElse(null);
        Long remainingSecs = null;
        if (nextToken.isPresent() && nextToken.get().getCalledAt() != null) {
            long elapsed = Duration.between(nextToken.get().getCalledAt(), LocalDateTime.now()).getSeconds();
            remainingSecs = Math.max(0, 120 - elapsed);
        }

        String waitRange = queueIntelligenceService.calculateEstimatedWaitRange(activeCount);

        QueueUpdateDto update = new QueueUpdateDto(
                canteenId, eventType, nextNum, remainingSecs, activeCount, waitRange, updatedToken);
        webSocketPublisher.publishQueueUpdate(canteenId, update);
    }
}

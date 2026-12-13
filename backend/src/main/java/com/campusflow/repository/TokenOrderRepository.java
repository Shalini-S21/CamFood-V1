package com.campusflow.repository;

import com.campusflow.entity.FoodCategory;
import com.campusflow.entity.TokenOrder;
import com.campusflow.entity.TokenStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Repository
public interface TokenOrderRepository extends JpaRepository<TokenOrder, Long> {

    @Query("SELECT COALESCE(MAX(t.tokenNumber), 100) FROM TokenOrder t WHERE t.canteen.id = :canteenId")
    Long findMaxTokenNumberByCanteenId(@Param("canteenId") Long canteenId);

    List<TokenOrder> findByCanteenIdAndStatusInOrderByIdAsc(Long canteenId, List<TokenStatus> statuses);

    Optional<TokenOrder> findFirstByCanteenIdAndStatusOrderByIdAsc(Long canteenId, TokenStatus status);

    Optional<TokenOrder> findFirstByStudentIdAndStatusInOrderByCreatedAtDesc(Long studentId, List<TokenStatus> statuses);

    long countByCanteenIdAndStatusIn(Long canteenId, List<TokenStatus> statuses);

    @Query("SELECT COUNT(t) FROM TokenOrder t WHERE t.canteen.id = :canteenId AND t.status IN ('WAITING', 'NEXT') AND t.id < :tokenId")
    long countTokensAhead(@Param("canteenId") Long canteenId, @Param("tokenId") Long tokenId);

    List<TokenOrder> findByStatusAndCalledAtBefore(TokenStatus status, LocalDateTime expiryThreshold);

    List<TokenOrder> findByStudentIdOrderByCreatedAtDesc(Long studentId);

    List<TokenOrder> findByCanteenIdOrderByCreatedAtDesc(Long canteenId);

    List<TokenOrder> findByCanteenIdAndStatusInOrderByCreatedAtDesc(Long canteenId, List<TokenStatus> statuses);

    // Sales Aggregation for Today: Group by FoodItem
    @Query("SELECT t.foodItem.id, t.foodItem.name, t.foodItem.category, SUM(t.quantity) as totalQty " +
           "FROM TokenOrder t " +
           "WHERE t.canteen.college.id = :collegeId " +
           "AND t.status = 'DISTRIBUTED' " +
           "AND t.createdAt >= :startOfDay " +
           "AND t.foodItem.category = :category " +
           "GROUP BY t.foodItem.id, t.foodItem.name, t.foodItem.category " +
           "ORDER BY totalQty DESC")
    List<Object[]> findTopSalesByCollegeAndCategoryToday(
            @Param("collegeId") Long collegeId,
            @Param("category") FoodCategory category,
            @Param("startOfDay") LocalDateTime startOfDay);

    @Query("SELECT t.foodItem.id, t.foodItem.name, t.foodItem.category, SUM(t.quantity) as totalQty " +
           "FROM TokenOrder t " +
           "WHERE t.canteen.id = :canteenId " +
           "AND t.status = 'DISTRIBUTED' " +
           "AND t.createdAt >= :startOfDay " +
           "AND t.foodItem.category = :category " +
           "GROUP BY t.foodItem.id, t.foodItem.name, t.foodItem.category " +
           "ORDER BY totalQty DESC")
    List<Object[]> findTopSalesByCanteenAndCategoryToday(
            @Param("canteenId") Long canteenId,
            @Param("category") FoodCategory category,
            @Param("startOfDay") LocalDateTime startOfDay);

    // Hourly distribution for Queue Intelligence
    @Query("SELECT FUNCTION('TO_CHAR', t.createdAt, 'HH24'), COUNT(t) " +
           "FROM TokenOrder t " +
           "WHERE t.canteen.id = :canteenId " +
           "AND t.createdAt >= :since " +
           "GROUP BY FUNCTION('TO_CHAR', t.createdAt, 'HH24')")
    List<Object[]> findHourlyDistributionByCanteen(
            @Param("canteenId") Long canteenId,
            @Param("since") LocalDateTime since);

    long countByStatus(TokenStatus status);

    @Query("SELECT COALESCE(SUM(t.quantity), 0) FROM TokenOrder t WHERE t.canteen.id = :canteenId AND t.foodItem.id = :foodId AND t.createdAt >= :startDate AND t.createdAt < :endDate AND t.status = 'DISTRIBUTED'")
    Long getQuantitySoldBetweenDates(@Param("canteenId") Long canteenId, @Param("foodId") Long foodId, @Param("startDate") LocalDateTime startDate, @Param("endDate") LocalDateTime endDate);
}

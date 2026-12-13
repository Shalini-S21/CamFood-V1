package com.campusflow.service;

import com.campusflow.ai.QueueIntelligenceService;
import com.campusflow.dto.AdminDashboardDto;
import com.campusflow.dto.CanteenDto;
import com.campusflow.entity.Canteen;
import com.campusflow.entity.College;
import com.campusflow.entity.TokenStatus;
import com.campusflow.entity.UserRole;
import com.campusflow.repository.CanteenRepository;
import com.campusflow.repository.CollegeRepository;
import com.campusflow.repository.TokenOrderRepository;
import com.campusflow.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AdminService {

    private final CollegeRepository collegeRepository;
    private final CanteenRepository canteenRepository;
    private final UserRepository userRepository;
    private final TokenOrderRepository tokenOrderRepository;
    private final QueueIntelligenceService queueIntelligenceService;

    public AdminService(CollegeRepository collegeRepository,
                        CanteenRepository canteenRepository,
                        UserRepository userRepository,
                        TokenOrderRepository tokenOrderRepository,
                        QueueIntelligenceService queueIntelligenceService) {
        this.collegeRepository = collegeRepository;
        this.canteenRepository = canteenRepository;
        this.userRepository = userRepository;
        this.tokenOrderRepository = tokenOrderRepository;
        this.queueIntelligenceService = queueIntelligenceService;
    }

    @Transactional(readOnly = true)
    public AdminDashboardDto getAdminDashboard() {
        AdminDashboardDto dto = new AdminDashboardDto();
        List<College> colleges = collegeRepository.findAll();

        dto.setTotalColleges(colleges.size());
        dto.setTotalCanteens(canteenRepository.count());
        dto.setTotalVendors(userRepository.countByRole(UserRole.VENDOR));
        dto.setTotalStudents(userRepository.countByRole(UserRole.STUDENT));
        dto.setTotalOrdersToday(tokenOrderRepository.count());
        dto.setActiveTokensSystemWide(tokenOrderRepository.countByStatus(TokenStatus.WAITING) 
                + tokenOrderRepository.countByStatus(TokenStatus.NEXT));

        List<AdminDashboardDto.CollegeOverview> collegeOverviews = new ArrayList<>();

        for (College college : colleges) {
            AdminDashboardDto.CollegeOverview cov = new AdminDashboardDto.CollegeOverview();
            cov.setCollegeId(college.getId());
            cov.setCode(college.getCode());
            cov.setName(college.getName());
            cov.setDomain(college.getEmailDomain());

            List<Canteen> canteens = canteenRepository.findByCollegeId(college.getId());
            cov.setCanteenCount(canteens.size());
            cov.setStudentCount(userRepository.findByCollegeId(college.getId()).stream()
                    .filter(u -> u.getRole() == UserRole.STUDENT)
                    .count());

            long collegeActiveTokens = 0;
            List<CanteenDto> canteenDtos = new ArrayList<>();
            for (Canteen c : canteens) {
                long cActive = tokenOrderRepository.countByCanteenIdAndStatusIn(
                        c.getId(), Arrays.asList(TokenStatus.WAITING, TokenStatus.NEXT));
                collegeActiveTokens += cActive;

                String queueStatus = cActive <= 3 ? "LOW" : cActive <= 8 ? "MODERATE" : "HIGH";
                String waitRange = queueIntelligenceService.calculateEstimatedWaitRange(cActive);
                String vendorName = c.getVendor() != null ? c.getVendor().getFullName() : "Unassigned";

                canteenDtos.add(new CanteenDto(
                        c.getId(),
                        college.getId(),
                        college.getName(),
                        college.getCode(),
                        c.getName(),
                        c.getLocationDesc(),
                        c.getVendor() != null ? c.getVendor().getId() : null,
                        vendorName,
                        cActive,
                        queueStatus,
                        waitRange,
                        c.getIsActive() == 1
                ));
            }
            cov.setActiveTokens(collegeActiveTokens);
            cov.setCanteens(canteenDtos);
            collegeOverviews.add(cov);
        }

        dto.setColleges(collegeOverviews);
        return dto;
    }
}

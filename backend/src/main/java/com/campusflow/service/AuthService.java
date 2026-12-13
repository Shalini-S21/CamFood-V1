package com.campusflow.service;

import com.campusflow.config.CollegeDomainProperties;
import com.campusflow.dto.AuthRequest;
import com.campusflow.dto.AuthResponse;
import com.campusflow.dto.RegisterRequest;
import com.campusflow.entity.Canteen;
import com.campusflow.entity.College;
import com.campusflow.entity.User;
import com.campusflow.entity.UserRole;
import com.campusflow.exception.InvalidOperationException;
import com.campusflow.exception.ResourceNotFoundException;
import com.campusflow.repository.CanteenRepository;
import com.campusflow.repository.CollegeRepository;
import com.campusflow.repository.UserRepository;
import com.campusflow.security.JwtTokenProvider;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final CollegeRepository collegeRepository;
    private final CanteenRepository canteenRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtTokenProvider tokenProvider;
    private final CollegeDomainProperties domainProperties;

    public AuthService(UserRepository userRepository,
                       CollegeRepository collegeRepository,
                       CanteenRepository canteenRepository,
                       PasswordEncoder passwordEncoder,
                       AuthenticationManager authenticationManager,
                       JwtTokenProvider tokenProvider,
                       CollegeDomainProperties domainProperties) {
        this.userRepository = userRepository;
        this.collegeRepository = collegeRepository;
        this.canteenRepository = canteenRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.tokenProvider = tokenProvider;
        this.domainProperties = domainProperties;
    }

    @Transactional
    public AuthResponse registerStudent(RegisterRequest request) {
        String email = request.getEmail().toLowerCase().trim();

        if (userRepository.existsByEmail(email)) {
            throw new InvalidOperationException("An account with this institutional email already exists");
        }

        // Automatic College Identification from institutional email domain
        String collegeCode = domainProperties.resolveCollegeCodeByEmail(email);
        if (collegeCode == null) {
            throw new InvalidOperationException(
                    "Invalid institutional email domain. Allowed domains: @kce.ac.in (KCE), @kit.ac.in (KIT), @kahe.edu.in (KAHE)");
        }

        College college = collegeRepository.findByCode(collegeCode)
                .orElseThrow(() -> new ResourceNotFoundException("College configuration not found for code: " + collegeCode));

        User user = new User(
                request.getFullName(),
                email,
                passwordEncoder.encode(request.getPassword()),
                UserRole.STUDENT,
                college
        );

        User savedUser = userRepository.save(user);

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, request.getPassword()));
        String token = tokenProvider.generateToken(authentication);

        return new AuthResponse(
                token,
                savedUser.getId(),
                savedUser.getFullName(),
                savedUser.getEmail(),
                savedUser.getRole(),
                college.getId(),
                college.getName(),
                college.getCode(),
                null,
                null
        );
    }

    @Transactional(readOnly = true)
    public AuthResponse login(AuthRequest request) {
        String email = request.getEmail().toLowerCase().trim();

        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, request.getPassword()));

        String token = tokenProvider.generateToken(authentication);

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Long collegeId = user.getCollege() != null ? user.getCollege().getId() : null;
        String collegeName = user.getCollege() != null ? user.getCollege().getName() : null;
        String collegeCode = user.getCollege() != null ? user.getCollege().getCode() : null;

        Long canteenId = null;
        String canteenName = null;

        if (user.getRole() == UserRole.VENDOR) {
            Optional<Canteen> assignedCanteen = canteenRepository.findByVendorId(user.getId());
            if (assignedCanteen.isPresent()) {
                canteenId = assignedCanteen.get().getId();
                canteenName = assignedCanteen.get().getName();
                if (assignedCanteen.get().getCollege() != null) {
                    collegeId = assignedCanteen.get().getCollege().getId();
                    collegeName = assignedCanteen.get().getCollege().getName();
                    collegeCode = assignedCanteen.get().getCollege().getCode();
                }
            }
        }

        return new AuthResponse(
                token,
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getRole(),
                collegeId,
                collegeName,
                collegeCode,
                canteenId,
                canteenName
        );
    }
}

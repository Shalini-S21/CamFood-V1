package com.campusflow.controller;

import com.campusflow.dto.ApiResponse;
import com.campusflow.dto.TokenBookRequest;
import com.campusflow.dto.TokenOrderDto;
import com.campusflow.security.CustomUserDetails;
import com.campusflow.service.TokenService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/tokens")
@Tag(name = "Token Management", description = "FCFS token booking and cancellation")
public class TokenController {

    private final TokenService tokenService;

    public TokenController(TokenService tokenService) {
        this.tokenService = tokenService;
    }

    @PostMapping("/book")
    @Operation(summary = "Book a new digital token in FCFS order")
    public ResponseEntity<ApiResponse<TokenOrderDto>> bookToken(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody TokenBookRequest request) {
        TokenOrderDto dto = tokenService.bookToken(userDetails.getId(), request);
        return ResponseEntity.ok(ApiResponse.ok("Token booked successfully", dto));
    }

    @PostMapping("/{id}/cancel")
    @Operation(summary = "Cancel an active waiting token")
    public ResponseEntity<ApiResponse<TokenOrderDto>> cancelToken(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable Long id) {
        TokenOrderDto dto = tokenService.cancelToken(userDetails.getId(), id);
        return ResponseEntity.ok(ApiResponse.ok("Token cancelled successfully", dto));
    }
}

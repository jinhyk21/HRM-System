package com.hrm.system.hrm_system_server.security.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.Instant;
import java.util.List;

/**
 * DTO for authentication responses (login and refresh)
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AuthResponse {
    
    private String accessToken;
    private String refreshToken;
    private Instant accessTokenExpiresAt;
    private Instant refreshTokenExpiresAt;
    private Long userId;
    private Long tenantId;
    private String tenantCode;
    private List<String> roles;
    private List<String> permissions;
    private boolean isSuperAdmin;
    private String jti;
}
package com.hrm.system.hrm_system_server.security.handler;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hrm.system.hrm_system_server.security.context.TenantContext;
import com.hrm.system.hrm_system_server.security.jwt.JwtUtil;
import com.hrm.system.hrm_system_server.security.service.TokenBlacklistService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.security.core.Authentication;
import org.springframework.security.web.authentication.logout.LogoutSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

/**
 * Custom logout success handler that blacklists JWT tokens and logs logout events.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class CustomLogoutSuccessHandler implements LogoutSuccessHandler {

    private final ObjectMapper objectMapper;
    private final JwtUtil jwtUtil;
    private final TokenBlacklistService tokenBlacklistService;
    private final AuditLoggingService auditLoggingService;

    @Override
    public void onLogoutSuccess(HttpServletRequest request,
                              HttpServletResponse response,
                              Authentication authentication) throws IOException {
        
        try {
            // Extract JWT token from request
            String jwt = extractJwtFromRequest(request);
            
            if (jwt != null) {
                try {
                    // Validate token before blacklisting
                    if (jwtUtil.validateToken(jwt)) {
                        String jti = jwtUtil.extractJti(jwt);
                        Long userId = jwtUtil.extractUserId(jwt);
                        Long tenantId = jwtUtil.extractTenantId(jwt);
                        
                        // Blacklist the token
                        tokenBlacklistService.blacklistToken(jti, jwt);
                        
                        // Log successful logout
                        auditLoggingService.logLogout(
                            userId,
                            tenantId,
                            request.getRemoteAddr(),
                            request.getHeader("User-Agent")
                        );
                        
                        log.info("User {} logged out successfully. Token blacklisted: {}", userId, jti);
                    }
                } catch (Exception e) {
                    log.warn("Failed to process logout for token: {}", e.getMessage());
                }
            }

            // Return success response
            response.setStatus(HttpServletResponse.SC_OK);
            response.setContentType(MediaType.APPLICATION_JSON_VALUE);
            response.setCharacterEncoding("UTF-8");

            Map<String, Object> successResponse = new HashMap<>();
            successResponse.put("timestamp", Instant.now());
            successResponse.put("status", HttpServletResponse.SC_OK);
            successResponse.put("message", "Logout successful");
            successResponse.put("tenant_id", TenantContext.getCurrentTenantId());

            response.getWriter().write(objectMapper.writeValueAsString(successResponse));

        } catch (Exception e) {
            log.error("Logout handler error: {}", e.getMessage());
            response.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);
            response.getWriter().write("{\"error\":\"Logout failed\"}");
        }
    }

    /**
     * Extract JWT token from Authorization header
     */
    private String extractJwtFromRequest(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");
        if (bearerToken != null && bearerToken.startsWith("Bearer ")) {
            return bearerToken.substring(7);
        }
        return null;
    }
}
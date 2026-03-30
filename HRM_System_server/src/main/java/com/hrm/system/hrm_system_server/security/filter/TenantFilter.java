package com.hrm.system.hrm_system_server.security.filter;

import com.hrm.system.hrm_system_server.security.context.TenantContext;
import com.hrm.system.hrm_system_server.security.jwt.JwtUtil;
import com.hrm.system.hrm_system_server.security.service.TokenBlacklistService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.security.web.util.matcher.AntPathRequestMatcher;
import org.springframework.security.web.util.matcher.RequestMatcher;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.Arrays;
import java.util.List;

/**
 * Tenant filter that enforces multi-tenant isolation at the filter level.
 * Must run before JWT authentication to ensure tenant context is established.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class TenantFilter extends OncePerRequestFilter {

    private final JwtUtil jwtUtil;
    private final TokenBlacklistService tokenBlacklistService;
    
    // Public endpoints that don't require tenant context
    private static final List<RequestMatcher> PUBLIC_ENDPOINTS = Arrays.asList(
        new AntPathRequestMatcher("/auth/login", "POST"),
        new AntPathRequestMatcher("/auth/refresh", "POST"),
        new AntPathRequestMatcher("/actuator/**"),
        new AntPathRequestMatcher("/error")
    );

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, 
                                  FilterChain filterChain) throws ServletException, IOException {
        
        try {
            // Skip tenant validation for public endpoints
            if (isPublicEndpoint(request)) {
                filterChain.doFilter(request, response);
                return;
            }

            // Extract and validate tenant from JWT
            String jwt = extractJwtFromRequest(request);
            
            if (jwt != null) {
                // Check if token is blacklisted
                if (tokenBlacklistService.isTokenBlacklisted(jwt)) {
                    log.warn("Blacklisted token attempt: {}", request.getRequestURI());
                    response.setStatus(HttpStatus.UNAUTHORIZED.value());
                    response.getWriter().write("{\"error\":\"Token has been revoked\"}");
                    return;
                }

                try {
                    // Extract tenant information from JWT
                    Long tenantId = jwtUtil.extractTenantId(jwt);
                    String tenantCode = jwtUtil.extractTenantCode(jwt);
                    
                    // Validate tenant information
                    if (tenantId == null || tenantCode == null) {
                        log.warn("Missing tenant information in JWT for request: {}", request.getRequestURI());
                        response.setStatus(HttpStatus.FORBIDDEN.value());
                        response.getWriter().write("{\"error\":\"Invalid tenant information\"}");
                        return;
                    }

                    // Set tenant context
                    TenantContext.setTenantId(tenantId);
                    TenantContext.setTenantCode(tenantCode);
                    
                    log.debug("Tenant context set: tenantId={}, tenantCode={}, uri={}", 
                             tenantId, tenantCode, request.getRequestURI());

                } catch (Exception e) {
                    log.warn("Failed to extract tenant from JWT: {}", e.getMessage());
                    response.setStatus(HttpStatus.FORBIDDEN.value());
                    response.getWriter().write("{\"error\":\"Invalid tenant information\"}");
                    return;
                }
            } else {
                log.warn("No JWT token found in request: {}", request.getRequestURI());
                response.setStatus(HttpStatus.FORBIDDEN.value());
                response.getWriter().write("{\"error\":\"Missing tenant authentication\"}");
                return;
            }

            // Continue with the filter chain
            filterChain.doFilter(request, response);

        } finally {
            // Always clear tenant context to prevent memory leaks
            TenantContext.clear();
        }
    }

    /**
     * Check if the request is for a public endpoint
     */
    private boolean isPublicEndpoint(HttpServletRequest request) {
        return PUBLIC_ENDPOINTS.stream()
                .anyMatch(matcher -> matcher.matches(request));
    }

    /**
     * Extract JWT token from Authorization header
     */
    private String extractJwtFromRequest(HttpServletRequest request) {
        String bearerToken = request.getHeader(HttpHeaders.AUTHORIZATION);
        if (bearerToken != null && bearerToken.startsWith("Bearer ")) {
            return bearerToken.substring(7);
        }
        return null;
    }

    /**
     * Override to exclude certain paths from this filter
     */
    @Override
    protected boolean shouldNotFilter(HttpServletRequest request) throws ServletException {
        // Don't filter OPTIONS requests (CORS preflight)
        return "OPTIONS".equals(request.getMethod());
    }
}
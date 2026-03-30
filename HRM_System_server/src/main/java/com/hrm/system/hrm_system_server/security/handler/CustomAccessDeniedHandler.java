package com.hrm.system.hrm_system_server.security.handler;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.hrm.system.hrm_system_server.security.context.TenantContext;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.web.access.AccessDeniedHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

/**
 * Custom access denied handler for authorization failures.
 * Handles both tenant isolation violations and permission denials.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class CustomAccessDeniedHandler implements AccessDeniedHandler {

    private final ObjectMapper objectMapper;
    private final AuditLoggingService auditLoggingService;

    @Override
    public void handle(HttpServletRequest request,
                      HttpServletResponse response,
                      AccessDeniedException accessDeniedException) throws IOException {
        
        String message = "Access denied";
        String error = "FORBIDDEN";
        
        // Log the access denied attempt
        Long tenantId = TenantContext.getCurrentTenantId();
        auditLoggingService.logAccessDenied(
            request.getRemoteAddr(),
            request.getHeader("User-Agent"),
            request.getRequestURI(),
            request.getMethod(),
            tenantId,
            accessDeniedException.getMessage()
        );

        // Set response details
        response.setStatus(HttpServletResponse.SC_FORBIDDEN);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setCharacterEncoding("UTF-8");

        // Create error response
        Map<String, Object> errorResponse = new HashMap<>();
        errorResponse.put("timestamp", Instant.now());
        errorResponse.put("status", HttpServletResponse.SC_FORBIDDEN);
        errorResponse.put("error", error);
        errorResponse.put("message", message);
        errorResponse.put("details", accessDeniedException.getMessage());
        errorResponse.put("path", request.getRequestURI());
        errorResponse.put("method", request.getMethod());
        errorResponse.put("tenant_id", tenantId);

        // Write response
        response.getWriter().write(objectMapper.writeValueAsString(errorResponse));
        
        log.warn("Access denied: {} {} - {} - Tenant: {}", 
                request.getMethod(), request.getRequestURI(), 
                accessDeniedException.getMessage(), tenantId);
    }
}
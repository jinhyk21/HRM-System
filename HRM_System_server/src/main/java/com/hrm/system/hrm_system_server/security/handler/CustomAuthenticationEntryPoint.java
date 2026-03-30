package com.hrm.system.hrm_system_server.security.handler;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.MediaType;
import org.springframework.security.core.AuthenticationException;
import org.springframework.security.web.AuthenticationEntryPoint;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

/**
 * Custom authentication entry point that handles unauthorized access attempts.
 * Returns JSON error response instead of redirecting to login page.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class CustomAuthenticationEntryPoint implements AuthenticationEntryPoint {

    private final ObjectMapper objectMapper;
    private final AuditLoggingService auditLoggingService;

    @Override
    public void commence(HttpServletRequest request, 
                       HttpServletResponse response,
                       AuthenticationException authException) throws IOException {
        
        String message = "Authentication required";
        String error = "UNAUTHORIZED";
        
        // Log the unauthorized access attempt
        auditLoggingService.logUnauthorizedAccess(
            request.getRemoteAddr(),
            request.getHeader("User-Agent"),
            request.getRequestURI(),
            request.getMethod()
        );

        // Set response details
        response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
        response.setContentType(MediaType.APPLICATION_JSON_VALUE);
        response.setCharacterEncoding("UTF-8");

        // Create error response
        Map<String, Object> errorResponse = new HashMap<>();
        errorResponse.put("timestamp", Instant.now());
        errorResponse.put("status", HttpServletResponse.SC_UNAUTHORIZED);
        errorResponse.put("error", error);
        errorResponse.put("message", message);
        errorResponse.put("path", request.getRequestURI());
        errorResponse.put("method", request.getMethod());

        // Write response
        response.getWriter().write(objectMapper.writeValueAsString(errorResponse));
        
        log.warn("Unauthorized access attempt: {} {} - {}", 
                request.getMethod(), request.getRequestURI(), authException.getMessage());
    }
}
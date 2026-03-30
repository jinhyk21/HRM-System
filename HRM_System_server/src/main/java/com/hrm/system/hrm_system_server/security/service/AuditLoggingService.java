package com.hrm.system.hrm_system_server.security.service;

import com.hrm.system.hrm_system_server.security.context.TenantContext;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.Instant;

/**
 * Service for logging security events and audit trails.
 * Logs all authentication and authorization events for compliance and monitoring.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class AuditLoggingService {

    /**
     * Log successful login attempt
     */
    public void logLoginSuccess(Long userId, Long tenantId, String email, 
                              String ipAddress, String userAgent) {
        log.info("LOGIN_SUCCESS - User: {}, Tenant: {}, Email: {}, IP: {}, Agent: {}", 
                userId, tenantId, email, ipAddress, userAgent);
        
        // In a production system, you would also:
        // 1. Store this in a database audit log table
        // 2. Send to a centralized logging system (ELK, Splunk, etc.)
        // 3. Trigger security alerts for suspicious patterns
    }

    /**
     * Log failed login attempt
     */
    public void logLoginFailure(String email, String ipAddress, String userAgent, 
                              String reason) {
        log.warn("LOGIN_FAILURE - Email: {}, IP: {}, Agent: {}, Reason: {}", 
                email, ipAddress, userAgent, reason);
        
        // In a production system, you would also:
        // 1. Track failed attempts per IP/user for rate limiting
        // 2. Trigger account lockout after threshold
        // 3. Send security alerts for brute force attempts
    }

    /**
     * Log logout event
     */
    public void logLogout(Long userId, Long tenantId, String ipAddress, String userAgent) {
        log.info("LOGOUT - User: {}, Tenant: {}, IP: {}, Agent: {}", 
                userId, tenantId, ipAddress, userAgent);
    }

    /**
     * Log refresh token usage
     */
    public void logTokenRefresh(Long userId, Long tenantId, String ipAddress, String userAgent) {
        log.info("TOKEN_REFRESH - User: {}, Tenant: {}, IP: {}, Agent: {}", 
                userId, tenantId, ipAddress, userAgent);
    }

    /**
     * Log unauthorized access attempt
     */
    public void logUnauthorizedAccess(String ipAddress, String userAgent, 
                                    String requestUri, String method) {
        log.warn("UNAUTHORIZED_ACCESS - IP: {}, Agent: {}, URI: {}, Method: {}", 
                ipAddress, userAgent, requestUri, method);
        
        // In a production system, you would also:
        // 1. Track patterns of unauthorized access
        // 2. Implement IP blocking for repeated attempts
        // 3. Send security alerts
    }

    /**
     * Log access denied (authorization failure)
     */
    public void logAccessDenied(String ipAddress, String userAgent, String requestUri, 
                              String method, Long tenantId, String reason) {
        log.warn("ACCESS_DENIED - IP: {}, Agent: {}, URI: {}, Method: {}, Tenant: {}, Reason: {}", 
                ipAddress, userAgent, requestUri, method, tenantId, reason);
    }

    /**
     * Log tenant isolation violation
     */
    public void logTenantViolation(Long userId, Long attemptedTenantId, 
                                 String ipAddress, String userAgent) {
        log.error("TENANT_VIOLATION - User: {}, Attempted Tenant: {}, IP: {}, Agent: {}", 
                 userId, attemptedTenantId, ipAddress, userAgent);
        
        // This is a critical security event that should trigger immediate alerts
    }

    /**
     * Log token blacklist event
     */
    public void logTokenBlacklisted(String jti, Long userId, Long tenantId, String reason) {
        log.info("TOKEN_BLACKLISTED - JTI: {}, User: {}, Tenant: {}, Reason: {}", 
                jti, userId, tenantId, reason);
    }

    /**
     * Log suspicious activity
     */
    public void logSuspiciousActivity(String activity, Long userId, Long tenantId, 
                                    String ipAddress, String details) {
        log.warn("SUSPICIOUS_ACTIVITY - Activity: {}, User: {}, Tenant: {}, IP: {}, Details: {}", 
                activity, userId, tenantId, ipAddress, details);
    }

    /**
     * Get current context for audit logging
     */
    public AuditContext getCurrentContext() {
        return AuditContext.builder()
                .tenantId(TenantContext.getCurrentTenantId())
                .tenantCode(TenantContext.getCurrentTenantCode())
                .build();
    }

    /**
     * Audit context for tracking current request context
     */
    @lombok.Builder
    @lombok.Data
    public static class AuditContext {
        private Long tenantId;
        private String tenantCode;
    }
}
package com.hrm.system.hrm_system_server.security.util;

/**
 * Security constants for JWT, permissions, and other security-related configurations.
 */
public class SecurityConstants {
    
    // JWT Configuration
    public static final String JWT_SECRET_PROPERTY = "jwt.secret";
    public static final String JWT_ACCESS_EXPIRATION_PROPERTY = "jwt.access-token-expiration";
    public static final String JWT_REFRESH_EXPIRATION_PROPERTY = "jwt.refresh-token-expiration";
    
    public static final long DEFAULT_ACCESS_TOKEN_EXPIRATION = 3600; // 1 hour
    public static final long DEFAULT_REFRESH_TOKEN_EXPIRATION = 604800; // 7 days
    
    // JWT Claims
    public static final String CLAIM_USER_ID = "user_id";
    public static final String CLAIM_TENANT_ID = "tenant_id";
    public static final String CLAIM_TENANT_CODE = "tenant_code";
    public static final String CLAIM_ROLES = "roles";
    public static final String CLAIM_PERMISSIONS = "permissions";
    public static final String CLAIM_IS_SUPER_ADMIN = "is_super_admin";
    public static final String CLAIM_JTI = "jti";
    
    // Authentication
    public static final String AUTHORIZATION_HEADER = "Authorization";
    public static final String BEARER_PREFIX = "Bearer ";
    
    // Permissions
    public static final String PERMISSION_READ = "READ";
    public static final String PERMISSION_WRITE = "WRITE";
    public static final String PERMISSION_DELETE = "DELETE";
    public static final String PERMISSION_ADMIN = "ADMIN";
    
    // Roles
    public static final String ROLE_SUPER_ADMIN = "SUPER_ADMIN";
    public static final String ROLE_TENANT_ADMIN = "TENANT_ADMIN";
    public static final String ROLE_USER = "USER";
    public static final String ROLE_VIEWER = "VIEWER";
    
    // Endpoints
    public static final String AUTH_LOGIN_ENDPOINT = "/auth/login";
    public static final String AUTH_REFRESH_ENDPOINT = "/auth/refresh";
    public static final String AUTH_LOGOUT_ENDPOINT = "/auth/logout";
    
    // Headers
    public static final String HEADER_USER_AGENT = "User-Agent";
    public static final String HEADER_X_FORWARDED_FOR = "X-Forwarded-For";
    public static final String HEADER_X_REAL_IP = "X-Real-IP";
    
    // Redis
    public static final String REDIS_BLACKLIST_PREFIX = "blacklist:";
    public static final long REDIS_BLACKLIST_EXPIRATION_HOURS = 24;
    
    // Rate Limiting
    public static final int MAX_LOGIN_ATTEMPTS = 5;
    public static final long LOCKOUT_DURATION_MINUTES = 15;
    
    // Account Status
    public static final String ACCOUNT_STATUS_ACTIVE = "ACTIVE";
    public static final String ACCOUNT_STATUS_LOCKED = "LOCKED";
    public static final String ACCOUNT_STATUS_DISABLED = "DISABLED";
    
    // Audit Events
    public static final String AUDIT_EVENT_LOGIN_SUCCESS = "LOGIN_SUCCESS";
    public static final String AUDIT_EVENT_LOGIN_FAILURE = "LOGIN_FAILURE";
    public static final String AUDIT_EVENT_LOGOUT = "LOGOUT";
    public static final String AUDIT_EVENT_TOKEN_REFRESH = "TOKEN_REFRESH";
    public static final String AUDIT_EVENT_UNAUTHORIZED_ACCESS = "UNAUTHORIZED_ACCESS";
    public static final String AUDIT_EVENT_ACCESS_DENIED = "ACCESS_DENIED";
    public static final String AUDIT_EVENT_TENANT_VIOLATION = "TENANT_VIOLATION";
    public static final String AUDIT_EVENT_TOKEN_BLACKLISTED = "TOKEN_BLACKLISTED";
    public static final String AUDIT_EVENT_SUSPICIOUS_ACTIVITY = "SUSPICIOUS_ACTIVITY";
    
    // Security Headers
    public static final String HEADER_X_CONTENT_TYPE_OPTIONS = "X-Content-Type-Options";
    public static final String HEADER_X_FRAME_OPTIONS = "X-Frame-Options";
    public static final String HEADER_X_XSS_PROTECTION = "X-XSS-Protection";
    public static final String HEADER_STRICT_TRANSPORT_SECURITY = "Strict-Transport-Security";
    
    // CORS
    public static final String CORS_ALLOW_ORIGIN = "*";
    public static final String CORS_ALLOW_METHODS = "GET, POST, PUT, DELETE, OPTIONS";
    public static final String CORS_ALLOW_HEADERS = "Authorization, Content-Type, X-Requested-With";
    
    private SecurityConstants() {
        // Utility class - prevent instantiation
    }
}
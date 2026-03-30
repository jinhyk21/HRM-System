package com.hrm.system.hrm_system_server.security.service;

import com.hrm.system.hrm_system_server.security.annotation.RequirePermission;
import com.hrm.system.hrm_system_server.security.context.TenantContext;
import com.hrm.system.hrm_system_server.security.jwt.JwtUtil;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.access.PermissionEvaluator;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.stereotype.Component;

import java.io.Serializable;
import java.util.Collection;
import java.util.List;

/**
 * Custom permission evaluator that checks permissions from JWT tokens.
 * Avoids database queries by using permissions stored in JWT claims.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class CustomPermissionEvaluator implements PermissionEvaluator {

    private final JwtUtil jwtUtil;

    @Override
    public boolean hasPermission(Authentication authentication, Object targetDomainObject, Object permission) {
        if (authentication == null || permission == null) {
            return false;
        }

        String permissionStr = permission.toString();
        
        // Check if user has the required permission
        return hasPermission(authentication, permissionStr);
    }

    @Override
    public boolean hasPermission(Authentication authentication, Serializable targetId, String targetType, Object permission) {
        if (authentication == null || permission == null) {
            return false;
        }

        String permissionStr = permission.toString();
        
        // Check if user has the required permission
        return hasPermission(authentication, permissionStr);
    }

    /**
     * Check if user has specific permission
     */
    public boolean hasPermission(Authentication authentication, String permission) {
        if (authentication == null || permission == null) {
            return false;
        }

        try {
            // Get current JWT token from security context (would need to be stored there)
            // For now, we'll check against granted authorities
            Collection<? extends GrantedAuthority> authorities = authentication.getAuthorities();
            
            for (GrantedAuthority authority : authorities) {
                if (permission.equals(authority.getAuthority())) {
                    return true;
                }
            }

            // Additional check for tenant-specific permissions
            Long tenantId = TenantContext.getCurrentTenantId();
            if (tenantId != null) {
                String tenantPermission = permission + ":" + tenantId;
                for (GrantedAuthority authority : authorities) {
                    if (tenantPermission.equals(authority.getAuthority())) {
                        return true;
                    }
                }
            }

            return false;

        } catch (Exception e) {
            log.error("Error checking permission: {}", e.getMessage());
            return false;
        }
    }

    /**
     * Check if user has any of the specified permissions
     */
    public boolean hasAnyPermission(Authentication authentication, List<String> permissions) {
        if (authentication == null || permissions == null || permissions.isEmpty()) {
            return false;
        }

        for (String permission : permissions) {
            if (hasPermission(authentication, permission)) {
                return true;
            }
        }

        return false;
    }

    /**
     * Check if user has all of the specified permissions
     */
    public boolean hasAllPermissions(Authentication authentication, List<String> permissions) {
        if (authentication == null || permissions == null || permissions.isEmpty()) {
            return false;
        }

        for (String permission : permissions) {
            if (!hasPermission(authentication, permission)) {
                return false;
            }
        }

        return true;
    }

    /**
     * Check permissions from JWT token directly
     */
    public boolean hasPermissionFromJwt(String jwt, String permission) {
        try {
            if (jwt == null || permission == null) {
                return false;
            }

            List<String> userPermissions = jwtUtil.extractPermissions(jwt);
            return userPermissions != null && userPermissions.contains(permission);

        } catch (Exception e) {
            log.error("Error checking JWT permissions: {}", e.getMessage());
            return false;
        }
    }
}
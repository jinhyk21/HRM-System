package com.hrm.system.hrm_system_server.security.context;

import lombok.extern.slf4j.Slf4j;

/**
 * ThreadLocal-based context for storing tenant information during request processing.
 * Ensures multi-tenant isolation by providing tenant_id for all database operations.
 */
@Slf4j
public class TenantContext {
    
    private static final ThreadLocal<Long> CURRENT_TENANT_ID = new ThreadLocal<>();
    private static final ThreadLocal<String> CURRENT_TENANT_CODE = new ThreadLocal<>();
    
    /**
     * Set the current tenant ID
     * @param tenantId the tenant ID
     */
    public static void setTenantId(Long tenantId) {
        CURRENT_TENANT_ID.set(tenantId);
        log.debug("Set tenant context: tenantId={}", tenantId);
    }
    
    /**
     * Set the current tenant code
     * @param tenantCode the tenant code
     */
    public static void setTenantCode(String tenantCode) {
        CURRENT_TENANT_CODE.set(tenantCode);
        log.debug("Set tenant context: tenantCode={}", tenantCode);
    }
    
    /**
     * Get the current tenant ID
     * @return the tenant ID or null if not set
     */
    public static Long getCurrentTenantId() {
        return CURRENT_TENANT_ID.get();
    }
    
    /**
     * Get the current tenant code
     * @return the tenant code or null if not set
     */
    public static String getCurrentTenantCode() {
        return CURRENT_TENANT_CODE.get();
    }
    
    /**
     * Check if tenant context is set
     * @return true if tenant context is set
     */
    public static boolean isTenantSet() {
        return CURRENT_TENANT_ID.get() != null;
    }
    
    /**
     * Clear the tenant context
     * Must be called after request processing to prevent memory leaks
     */
    public static void clear() {
        CURRENT_TENANT_ID.remove();
        CURRENT_TENANT_CODE.remove();
        log.debug("Cleared tenant context");
    }
    
    /**
     * Get tenant ID with validation
     * @return the tenant ID
     * @throws IllegalStateException if tenant context is not set
     */
    public static Long requireTenantId() {
        Long tenantId = getCurrentTenantId();
        if (tenantId == null) {
            throw new IllegalStateException("Tenant context not set. This should not happen in a properly configured application.");
        }
        return tenantId;
    }
}
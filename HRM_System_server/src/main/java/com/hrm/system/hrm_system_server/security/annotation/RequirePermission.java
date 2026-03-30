package com.hrm.system.hrm_system_server.security.annotation;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * Custom annotation for method-level permission checking.
 * Can be used in addition to @PreAuthorize for more readable permission checks.
 */
@Target({ElementType.METHOD, ElementType.TYPE})
@Retention(RetentionPolicy.RUNTIME)
public @interface RequirePermission {
    
    /**
     * Required permission(s) for accessing the method
     */
    String[] value();
    
    /**
     * Logical operation for multiple permissions
     * AND: all permissions required
     * OR: any permission required
     */
    Logical operation() default Logical.OR;
    
    enum Logical {
        AND, OR
    }
}
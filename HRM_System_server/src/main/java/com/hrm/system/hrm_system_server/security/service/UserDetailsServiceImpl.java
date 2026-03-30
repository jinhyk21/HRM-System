package com.hrm.system.hrm_system_server.security.service;

import com.hrm.system.hrm_system_server.security.context.TenantContext;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

/**
 * UserDetailsService implementation for JWT-based authentication.
 * Loads user details for Spring Security context.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class UserDetailsServiceImpl implements UserDetailsService {

    // This would typically be injected with a repository/service
    // For JWT-based auth, we mainly need to validate the user exists
    // and provide authorities based on JWT claims

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        try {
            // In a real implementation, you would:
            // 1. Check if user exists in database
            // 2. Verify user is active
            // 3. Load user roles/permissions (though we get these from JWT)
            
            // For JWT-based authentication, we mainly need to validate the user exists
            // and provide a basic UserDetails object
            
            // Create authorities list (will be overridden by JWT claims in filter)
            Collection<GrantedAuthority> authorities = new ArrayList<>();
            
            // Add a basic authority to satisfy Spring Security requirements
            authorities.add(new SimpleGrantedAuthority("ROLE_USER"));
            
            // Create user details
            UserDetails userDetails = User.builder()
                    .username(username)
                    .password("") // Password not needed for JWT auth
                    .authorities(authorities)
                    .accountExpired(false)
                    .accountLocked(false)
                    .credentialsExpired(false)
                    .disabled(false)
                    .build();

            log.debug("Loaded user details for: {}", username);
            return userDetails;

        } catch (Exception e) {
            log.error("Error loading user details for: {}", username, e);
            throw new UsernameNotFoundException("User not found: " + username);
        }
    }

    /**
     * Create UserDetails from JWT claims
     */
    public UserDetails createUserDetailsFromJwt(String username, List<String> roles, List<String> permissions) {
        Collection<GrantedAuthority> authorities = new ArrayList<>();
        
        // Add roles as authorities
        if (roles != null) {
            for (String role : roles) {
                authorities.add(new SimpleGrantedAuthority("ROLE_" + role.toUpperCase()));
            }
        }
        
        // Add permissions as authorities
        if (permissions != null) {
            for (String permission : permissions) {
                authorities.add(new SimpleGrantedAuthority(permission));
            }
        }
        
        // Add tenant-specific authorities
        Long tenantId = TenantContext.getCurrentTenantId();
        if (tenantId != null) {
            authorities.add(new SimpleGrantedAuthority("TENANT_" + tenantId));
        }

        return User.builder()
                .username(username)
                .password("") // Password not needed for JWT auth
                .authorities(authorities)
                .accountExpired(false)
                .accountLocked(false)
                .credentialsExpired(false)
                .disabled(false)
                .build();
    }
}
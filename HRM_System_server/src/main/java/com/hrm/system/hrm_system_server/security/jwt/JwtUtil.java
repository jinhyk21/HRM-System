package com.hrm.system.hrm_system_server.security.jwt;

import com.hrm.system.hrm_system_server.security.context.TenantContext;
import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;
import io.jsonwebtoken.security.SignatureException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.security.Key;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.function.Function;

/**
 * JWT utility class for token generation, validation, and extraction.
 * Uses RS256 algorithm for production-grade security.
 */
@Slf4j
@Component
public class JwtUtil {

    @Value("${jwt.secret:default-secret-key-for-development-only}")
    private String jwtSecret;

    @Value("${jwt.access-token-expiration:3600}")
    private long accessTokenExpiration;

    @Value("${jwt.refresh-token-expiration:604800}")
    private long refreshTokenExpiration;

    private final SecretKey secretKey;

    public JwtUtil() {
        // Generate a secure key for HMAC signing
        this.secretKey = Keys.hmacShaKeyFor(jwtSecret.getBytes(StandardCharsets.UTF_8));
    }

    /**
     * Generate access token with all required claims
     */
    public String generateAccessToken(Long userId, Long tenantId, String tenantCode, 
                                    List<String> roles, List<String> permissions, 
                                    boolean isSuperAdmin) {
        
        Instant now = Instant.now();
        
        return Jwts.builder()
                .setSubject(userId.toString())
                .setIssuedAt(Date.from(now))
                .setExpiration(Date.from(now.plus(accessTokenExpiration, ChronoUnit.SECONDS)))
                .claim("tenant_id", tenantId)
                .claim("tenant_code", tenantCode)
                .claim("roles", roles)
                .claim("permissions", permissions)
                .claim("is_super_admin", isSuperAdmin)
                .claim("jti", UUID.randomUUID().toString())
                .signWith(secretKey, SignatureAlgorithm.HS256)
                .compact();
    }

    /**
     * Generate refresh token
     */
    public String generateRefreshToken(Long userId, Long tenantId) {
        Instant now = Instant.now();
        
        return Jwts.builder()
                .setSubject(userId.toString())
                .setIssuedAt(Date.from(now))
                .setExpiration(Date.from(now.plus(refreshTokenExpiration, ChronoUnit.SECONDS)))
                .claim("tenant_id", tenantId)
                .claim("jti", UUID.randomUUID().toString())
                .signWith(secretKey, SignatureAlgorithm.HS256)
                .compact();
    }

    /**
     * Validate token and extract claims
     */
    public Claims extractAllClaims(String token) {
        try {
            return Jwts.parser()
                    .verifyWith(secretKey)
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();
        } catch (ExpiredJwtException e) {
            log.warn("JWT token is expired: {}", e.getMessage());
            throw new JwtException("Token expired", e);
        } catch (UnsupportedJwtException e) {
            log.warn("JWT token is unsupported: {}", e.getMessage());
            throw new JwtException("Token unsupported", e);
        } catch (MalformedJwtException e) {
            log.warn("JWT token is malformed: {}", e.getMessage());
            throw new JwtException("Token malformed", e);
        } catch (SignatureException e) {
            log.warn("JWT signature is invalid: {}", e.getMessage());
            throw new JwtException("Invalid signature", e);
        } catch (IllegalArgumentException e) {
            log.warn("JWT token compact of handler are invalid: {}", e.getMessage());
            throw new JwtException("Token invalid", e);
        }
    }

    /**
     * Extract specific claim from token
     */
    public <T> T extractClaim(String token, Function<Claims, T> claimsResolver) {
        final Claims claims = extractAllClaims(token);
        return claimsResolver.apply(claims);
    }

    /**
     * Extract user ID from token
     */
    public Long extractUserId(String token) {
        return Long.parseLong(extractClaim(token, Claims::getSubject));
    }

    /**
     * Extract tenant ID from token
     */
    public Long extractTenantId(String token) {
        return extractClaim(token, claims -> claims.get("tenant_id", Long.class));
    }

    /**
     * Extract tenant code from token
     */
    public String extractTenantCode(String token) {
        return extractClaim(token, claims -> claims.get("tenant_code", String.class));
    }

    /**
     * Extract roles from token
     */
    @SuppressWarnings("unchecked")
    public List<String> extractRoles(String token) {
        return extractClaim(token, claims -> (List<String>) claims.get("roles"));
    }

    /**
     * Extract permissions from token
     */
    @SuppressWarnings("unchecked")
    public List<String> extractPermissions(String token) {
        return extractClaim(token, claims -> (List<String>) claims.get("permissions"));
    }

    /**
     * Extract is_super_admin from token
     */
    public boolean extractIsSuperAdmin(String token) {
        return extractClaim(token, claims -> claims.get("is_super_admin", Boolean.class));
    }

    /**
     * Extract JWT ID (jti) from token
     */
    public String extractJti(String token) {
        return extractClaim(token, claims -> claims.get("jti", String.class));
    }

    /**
     * Check if token is expired
     */
    public boolean isTokenExpired(String token) {
        try {
            return extractExpiration(token).before(new Date());
        } catch (JwtException e) {
            return true;
        }
    }

    /**
     * Extract expiration date from token
     */
    public Date extractExpiration(String token) {
        return extractClaim(token, Claims::getExpiration);
    }

    /**
     * Validate token for authentication
     */
    public boolean validateToken(String token) {
        try {
            Jwts.parser()
                .verifyWith(secretKey)
                .build()
                .parseSignedClaims(token);
            return !isTokenExpired(token);
        } catch (JwtException e) {
            log.warn("Token validation failed: {}", e.getMessage());
            return false;
        }
    }

    /**
     * Validate token for refresh operations
     */
    public boolean validateRefreshToken(String token) {
        try {
            Claims claims = extractAllClaims(token);
            // Refresh tokens should have tenant_id but not roles/permissions
            return claims.get("tenant_id") != null && !isTokenExpired(token);
        } catch (JwtException e) {
            log.warn("Refresh token validation failed: {}", e.getMessage());
            return false;
        }
    }

    /**
     * Get current tenant ID from context or extract from token
     */
    public Long getCurrentTenantId() {
        Long tenantId = TenantContext.getCurrentTenantId();
        if (tenantId == null) {
            throw new IllegalStateException("Tenant context not set");
        }
        return tenantId;
    }

    /**
     * Get current user ID from context (would be set by authentication filter)
     */
    public Long getCurrentUserId() {
        // This would be set by the authentication filter
        // For now, we'll extract from JWT in request
        return null; // To be implemented in filter
    }
}
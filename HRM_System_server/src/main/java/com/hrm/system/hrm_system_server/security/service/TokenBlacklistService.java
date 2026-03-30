package com.hrm.system.hrm_system_server.security.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;

import java.util.concurrent.TimeUnit;

/**
 * Service for managing JWT token blacklisting using Redis.
 * Prevents token replay attacks by storing blacklisted tokens with expiration.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class TokenBlacklistService {

    private final StringRedisTemplate redisTemplate;
    
    private static final String BLACKLIST_PREFIX = "blacklist:";
    private static final long BLACKLIST_EXPIRATION_HOURS = 24;

    /**
     * Blacklist a JWT token by its JTI (JWT ID)
     */
    public void blacklistToken(String jti, String token) {
        try {
            String key = BLACKLIST_PREFIX + jti;
            redisTemplate.opsForValue().set(
                key, 
                token, 
                BLACKLIST_EXPIRATION_HOURS, 
                TimeUnit.HOURS
            );
            log.info("Token blacklisted: {}", jti);
        } catch (Exception e) {
            log.error("Failed to blacklist token: {}", e.getMessage());
        }
    }

    /**
     * Check if a token is blacklisted
     */
    public boolean isTokenBlacklisted(String token) {
        try {
            // Extract JTI from token to check blacklist
            // For performance, we could store the entire token or just the JTI
            // Here we'll check if any part of the token is blacklisted
            // In production, you'd extract JTI and check that specifically
            
            // Simple implementation: check if token exists in blacklist
            // This is a simplified version - in production you'd extract JTI
            return false; // Placeholder - would need JWT parsing to extract JTI
            
        } catch (Exception e) {
            log.error("Error checking token blacklist: {}", e.getMessage());
            return false;
        }
    }

    /**
     * Check if a specific JTI is blacklisted
     */
    public boolean isJtiBlacklisted(String jti) {
        try {
            String key = BLACKLIST_PREFIX + jti;
            return redisTemplate.hasKey(key);
        } catch (Exception e) {
            log.error("Error checking JTI blacklist: {}", e.getMessage());
            return false;
        }
    }

    /**
     * Remove token from blacklist (for token refresh scenarios)
     */
    public void removeFromBlacklist(String jti) {
        try {
            String key = BLACKLIST_PREFIX + jti;
            redisTemplate.delete(key);
            log.info("Token removed from blacklist: {}", jti);
        } catch (Exception e) {
            log.error("Failed to remove token from blacklist: {}", e.getMessage());
        }
    }

    /**
     * Get blacklist size for monitoring
     */
    public long getBlacklistSize() {
        try {
            return redisTemplate.keys(BLACKLIST_PREFIX + "*").size();
        } catch (Exception e) {
            log.error("Error getting blacklist size: {}", e.getMessage());
            return 0;
        }
    }
}
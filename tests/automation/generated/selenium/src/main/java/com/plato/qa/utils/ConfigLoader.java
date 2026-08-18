package com.plato.qa.utils;

import io.github.cdimascio.dotenv.Dotenv;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * ConfigLoader - Loads configuration from .env file
 * 
 * Responsibility: Provides environment-driven configuration
 * - BASE_URL for the application under test
 * - Browser configuration
 * - Timeout settings
 * 
 * POLICY: Never load .env.example, only workspace-root .env
 * Runtime credentials come ONLY from .env
 */
public class ConfigLoader {

    private static final Logger logger = LoggerFactory.getLogger(ConfigLoader.class);
    private static Dotenv dotenv;

    static {
        try {
            // Load from workspace root .env only
            dotenv = Dotenv.configure()
                    .directory("../../../")  // Adjust path to reach workspace root from test execution
                    .load();
            logger.info("Environment configuration loaded from .env");
        } catch (Exception e) {
            logger.warn("Failed to load .env, will use environment variables", e);
        }
    }

    /**
     * Get the BASE_URL for the application
     * This is the ONLY way to specify the application under test
     * Never hardcode URLs
     */
    public static String getBaseUrl() {
        String baseUrl = getProperty("BASE_URL");
        if (baseUrl == null || baseUrl.isEmpty()) {
            logger.error("BASE_URL not configured in .env");
            throw new RuntimeException("BASE_URL environment variable is required");
        }
        logger.info("BASE_URL: {}", baseUrl);
        return baseUrl;
    }

    /**
     * Get a configuration property from .env
     * 
     * @param key the property key
     * @return the property value, or null if not found
     */
    public static String getProperty(String key) {
        if (dotenv != null) {
            return dotenv.get(key);
        }
        // Fallback to system environment variables
        return System.getenv(key);
    }

    /**
     * Get a configuration property with a default value
     * 
     * @param key the property key
     * @param defaultValue the default value if key not found
     * @return the property value or default
     */
    public static String getProperty(String key, String defaultValue) {
        String value = getProperty(key);
        return value != null ? value : defaultValue;
    }

    /**
     * Get a configuration property as integer
     * 
     * @param key the property key
     * @param defaultValue the default value if key not found
     * @return the property value as integer or default
     */
    public static int getPropertyInt(String key, int defaultValue) {
        try {
            String value = getProperty(key);
            return value != null ? Integer.parseInt(value) : defaultValue;
        } catch (NumberFormatException e) {
            logger.warn("Invalid integer value for property {}", key);
            return defaultValue;
        }
    }

    /**
     * Verify that required configuration is available
     * Call this during test setup to fail fast if configuration is missing
     */
    public static void validateConfiguration() {
        logger.info("Validating required configuration");
        String baseUrl = getProperty("BASE_URL");
        if (baseUrl == null || baseUrl.isEmpty()) {
            throw new RuntimeException("Missing required environment variable: BASE_URL");
        }
        logger.info("Configuration validation passed");
    }
}

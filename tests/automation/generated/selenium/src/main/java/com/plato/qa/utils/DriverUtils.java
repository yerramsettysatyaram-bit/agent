package com.plato.qa.utils;

import io.github.bonigarcia.wdm.WebDriverManager;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * DriverUtils - WebDriver management utilities
 * 
 * Responsibility: Creates and manages WebDriver instances
 * Encapsulates browser setup and teardown logic
 * Uses WebDriverManager for automatic driver version management
 */
public class DriverUtils {

    private static final Logger logger = LoggerFactory.getLogger(DriverUtils.class);

    /**
     * Create a Chrome WebDriver instance
     * Uses WebDriverManager to automatically download the correct chromedriver
     * 
     * @return a configured WebDriver instance
     */
    public static WebDriver createChromeDriver() {
        logger.info("Creating Chrome WebDriver instance");
        WebDriverManager.chromedriver().setup();
        ChromeOptions options = new ChromeOptions();
        // Uncomment for headless mode
        // options.addArguments("--headless");
        options.addArguments("--no-sandbox");
        options.addArguments("--disable-dev-shm-usage");
        return new ChromeDriver(options);
    }

    /**
     * Close the WebDriver and cleanup resources
     * 
     * @param driver the WebDriver instance to close
     */
    public static void closeDriver(WebDriver driver) {
        if (driver != null) {
            logger.info("Closing WebDriver");
            try {
                driver.quit();
            } catch (Exception e) {
                logger.error("Error closing WebDriver", e);
            }
        }
    }
}

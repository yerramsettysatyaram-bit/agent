package com.plato.qa.fixtures;

import org.openqa.selenium.WebDriver;
import org.testng.annotations.BeforeMethod;
import org.testng.annotations.AfterMethod;
import com.plato.qa.utils.DriverUtils;
import com.plato.qa.utils.ConfigLoader;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * TestFixture - Reusable test setup and teardown
 * 
 * Responsibility: Provides common fixture setup for all tests
 * - Creates and configures WebDriver
 * - Validates configuration
 * - Cleans up resources after tests
 * 
 * Extends this class or use @BeforeMethod/@AfterMethod to get driver
 */
public class TestFixture {

    protected WebDriver driver;
    protected String baseUrl;
    private static final Logger logger = LoggerFactory.getLogger(TestFixture.class);

    /**
     * Setup method - runs before each test
     * Creates WebDriver and configures application URL
     */
    @BeforeMethod
    public void setUp() {
        logger.info("Setting up test fixture");
        
        // Validate configuration
        ConfigLoader.validateConfiguration();
        
        // Get base URL from configuration
        baseUrl = ConfigLoader.getBaseUrl();
        
        // Create WebDriver
        driver = DriverUtils.createChromeDriver();
        driver.manage().window().maximize();
        
        logger.info("Test fixture setup complete");
    }

    /**
     * Teardown method - runs after each test
     * Closes WebDriver and cleans up resources
     */
    @AfterMethod
    public void tearDown() {
        logger.info("Tearing down test fixture");
        DriverUtils.closeDriver(driver);
        logger.info("Test fixture teardown complete");
    }

    /**
     * Get the WebDriver instance
     * @return the WebDriver
     */
    public WebDriver getDriver() {
        return driver;
    }

    /**
     * Get the base URL
     * @return the application base URL
     */
    public String getBaseUrl() {
        return baseUrl;
    }
}

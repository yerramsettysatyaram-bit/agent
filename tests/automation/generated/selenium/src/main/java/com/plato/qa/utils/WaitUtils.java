package com.plato.qa.utils;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.time.Duration;

/**
 * WaitUtils - Reusable wait utilities for test stability
 * 
 * Responsibility: Provides common wait patterns used across tests
 * Encapsulates Selenium explicit waits to reduce code duplication
 * All waits use configuration-driven timeout values
 */
public class WaitUtils {

    private static final Logger logger = LoggerFactory.getLogger(WaitUtils.class);
    private static final int DEFAULT_WAIT_SECONDS = 10;

    /**
     * Wait for an element to be present in the DOM
     * 
     * @param driver the WebDriver instance
     * @param locator the By locator of the element
     * @param timeoutSeconds the timeout in seconds
     * @return the WebElement when found
     */
    public static WebElement waitForElement(WebDriver driver, By locator, int timeoutSeconds) {
        logger.debug("Waiting for element: {}", locator);
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(timeoutSeconds));
        return wait.until(ExpectedConditions.presenceOfElementLocated(locator));
    }

    /**
     * Wait for an element to be visible on the page
     * 
     * @param driver the WebDriver instance
     * @param locator the By locator of the element
     * @param timeoutSeconds the timeout in seconds
     * @return the WebElement when visible
     */
    public static WebElement waitForElementVisible(WebDriver driver, By locator, int timeoutSeconds) {
        logger.debug("Waiting for element to be visible: {}", locator);
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(timeoutSeconds));
        return wait.until(ExpectedConditions.visibilityOfElementLocated(locator));
    }

    /**
     * Wait for an element to be clickable
     * 
     * @param driver the WebDriver instance
     * @param locator the By locator of the element
     * @param timeoutSeconds the timeout in seconds
     * @return the WebElement when clickable
     */
    public static WebElement waitForElementClickable(WebDriver driver, By locator, int timeoutSeconds) {
        logger.debug("Waiting for element to be clickable: {}", locator);
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(timeoutSeconds));
        return wait.until(ExpectedConditions.elementToBeClickable(locator));
    }

    /**
     * Wait for page title to contain text
     * 
     * @param driver the WebDriver instance
     * @param titleText the text that should appear in the title
     * @param timeoutSeconds the timeout in seconds
     * @return true if title contains the text
     */
    public static boolean waitForTitleContains(WebDriver driver, String titleText, int timeoutSeconds) {
        logger.debug("Waiting for page title to contain: {}", titleText);
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(timeoutSeconds));
        return wait.until(ExpectedConditions.titleContains(titleText));
    }

    /**
     * Wait for URL to contain text
     * 
     * @param driver the WebDriver instance
     * @param urlText the text that should appear in the URL
     * @param timeoutSeconds the timeout in seconds
     * @return true if URL contains the text
     */
    public static boolean waitForUrlContains(WebDriver driver, String urlText, int timeoutSeconds) {
        logger.debug("Waiting for URL to contain: {}", urlText);
        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(timeoutSeconds));
        return wait.until(ExpectedConditions.urlContains(urlText));
    }
}

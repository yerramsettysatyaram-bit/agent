package com.plato.qa.objects;

import org.openqa.selenium.By;

/**
 * LoginObjects - Locators/Objects for Login Page
 * PLAT-2 Test Automation
 * 
 * Responsibility: Defines all locators for the Login page elements
 * This layer contains ONLY locators, no action logic or business logic
 */
public class LoginObjects {

    // Username input field
    public static final By USERNAME_INPUT = By.xpath("//input[@name='username' or @id='username' or @placeholder='Username']");

    // Password input field
    public static final By PASSWORD_INPUT = By.xpath("//input[@name='password' or @id='password' or @placeholder='Password' or @type='password']");

    // Login button
    public static final By LOGIN_BUTTON = By.xpath("//button[contains(text(), 'Login') or @id='login' or @class='login-button']");

    // Error message container
    public static final By ERROR_MESSAGE = By.xpath("//div[contains(@class, 'error') or contains(@class, 'alert-error')]//p | //span[contains(@class, 'error')] | //div[@role='alert']");

    // Success indicator (for products page navigation)
    public static final By SUCCESS_INDICATOR = By.xpath("//h1[contains(text(), 'Products')] | //title[contains(text(), 'Products')]");

    // Login form container
    public static final By LOGIN_FORM = By.xpath("//form[contains(@class, 'login') or @id='login-form']");
}

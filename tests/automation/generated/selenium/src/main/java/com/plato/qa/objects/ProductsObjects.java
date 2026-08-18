package com.plato.qa.objects;

import org.openqa.selenium.By;

/**
 * ProductsObjects - Locators/Objects for Products Page
 * PLAT-2 Test Automation - TC-PLAT-2-014 verification
 * 
 * Responsibility: Defines all locators for the Products page elements
 * This layer contains ONLY locators, no action logic or business logic
 */
public class ProductsObjects {

    // Products page heading/title
    public static final By PAGE_TITLE = By.xpath("//h1[contains(text(), 'Products')] | //h2[contains(text(), 'Products')]");

    // Product listings container
    public static final By PRODUCTS_LIST = By.xpath("//div[contains(@class, 'products')] | //section[contains(@class, 'products')] | //ul[contains(@class, 'products')]");

    // Individual product items
    public static final By PRODUCT_ITEMS = By.xpath("//div[contains(@class, 'product')] | //li[contains(@class, 'product')] | //article[contains(@class, 'product')]");

    // Products page container
    public static final By PAGE_CONTAINER = By.xpath("//main | //div[@id='content'] | //div[contains(@class, 'container')]");

    // Logout button (indicates authenticated state)
    public static final By LOGOUT_BUTTON = By.xpath("//button[contains(text(), 'Logout')] | //a[contains(text(), 'Logout')] | //button[@id='logout']");
}

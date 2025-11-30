package com.example.aims.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

/**
 * Unit tests for PlaceOrderService.calculateShippingFee()
 * Following TDD approach: Red-Green-Refactor
 */
@DisplayName("PlaceOrderService - Shipping Fee Calculation Tests")
class PlaceOrderServiceTest {

    private PlaceOrderService placeOrderService;

    @BeforeEach
    void setUp() {
        placeOrderService = new PlaceOrderService();
    }

    @Test
    @DisplayName("TC_Shipping_01: Basic Fee - Hanoi Under 3kg")
    void testBasicFee_HanoiUnder3kg() {
        // Arrange
        Double orderAmount = 50000.0;
        Double weight = 2.5;
        String province = "Hà Nội";

        // Act
        Double actualFee = placeOrderService.calculateShippingFee(orderAmount, weight, province);

        // Assert
        assertEquals(22000.0, actualFee, 0.01, 
            "Base fee for Hà Nội with weight ≤ 3kg should be 22,000 VND");
    }

    @Test
    @DisplayName("TC_Shipping_02: Basic Fee - HCM Under 3kg (Boundary)")
    void testBasicFee_HCMExactly3kg() {
        // Arrange
        Double orderAmount = 80000.0;
        Double weight = 3.0;
        String province = "Hồ Chí Minh";

        // Act
        Double actualFee = placeOrderService.calculateShippingFee(orderAmount, weight, province);

        // Assert
        assertEquals(22000.0, actualFee, 0.01, 
            "Base fee for Hồ Chí Minh with exactly 3kg should be 22,000 VND");
    }

    @Test
    @DisplayName("TC_Shipping_03: Extra Fee - Hanoi Over 3kg")
    void testExtraFee_HanoiOver3kg() {
        // Arrange
        Double orderAmount = 90000.0;
        Double weight = 4.0;
        String province = "Hà Nội";

        // Act
        Double actualFee = placeOrderService.calculateShippingFee(orderAmount, weight, province);

        // Assert
        // 22,000 + ceil((4-3)/0.5) * 2,500 = 22,000 + 2 * 2,500 = 27,000
        assertEquals(27000.0, actualFee, 0.01, 
            "Fee for Hà Nội with 4kg should be 27,000 VND");
    }

    @Test
    @DisplayName("TC_Shipping_04: Basic Fee - Other Province Under 0.5kg (Boundary)")
    void testBasicFee_OtherProvinceExactly05kg() {
        // Arrange
        Double orderAmount = 60000.0;
        Double weight = 0.5;
        String province = "Đà Nẵng";

        // Act
        Double actualFee = placeOrderService.calculateShippingFee(orderAmount, weight, province);

        // Assert
        assertEquals(30000.0, actualFee, 0.01, 
            "Base fee for other provinces with exactly 0.5kg should be 30,000 VND");
    }

    @Test
    @DisplayName("TC_Shipping_05: Extra Fee - Other Province Over 0.5kg")
    void testExtraFee_OtherProvinceOver05kg() {
        // Arrange
        Double orderAmount = 70000.0;
        Double weight = 2.0;
        String province = "Hải Phòng";

        // Act
        Double actualFee = placeOrderService.calculateShippingFee(orderAmount, weight, province);

        // Assert
        // 30,000 + ceil((2.0-0.5)/0.5) * 2,500 = 30,000 + 3 * 2,500 = 37,500
        assertEquals(37500.0, actualFee, 0.01, 
            "Fee for Hải Phòng with 2kg should be 37,500 VND");
    }

    @Test
    @DisplayName("TC_Shipping_06: Subsidy Applied - Main City (Fee becomes 0)")
    void testSubsidy_MainCity_FeeBecomesZero() {
        // Arrange
        Double orderAmount = 150000.0; // > 100k, subsidy applies
        Double weight = 2.0;
        String province = "Hà Nội";

        // Act
        Double actualFee = placeOrderService.calculateShippingFee(orderAmount, weight, province);

        // Assert
        // 22,000 - 25,000 = -3,000 → max(0, -3,000) = 0
        assertEquals(0.0, actualFee, 0.01, 
            "Fee with subsidy should not be negative, minimum is 0");
    }

    @Test
    @DisplayName("TC_Shipping_07: Subsidy Applied - Other Province")
    void testSubsidy_OtherProvince() {
        // Arrange
        Double orderAmount = 120000.0; // > 100k, subsidy applies
        Double weight = 1.5;
        String province = "Cần Thơ";

        // Act
        Double actualFee = placeOrderService.calculateShippingFee(orderAmount, weight, province);

        // Assert
        // 30,000 + ceil((1.5-0.5)/0.5) * 2,500 = 30,000 + 2 * 2,500 = 35,000
        // 35,000 - 25,000 (subsidy) = 10,000
        assertEquals(10000.0, actualFee, 0.01, 
            "Fee for Cần Thơ with subsidy should be 10,000 VND");
    }

    @Test
    @DisplayName("TC_Shipping_08: Boundary - Order Amount at 100k (No subsidy)")
    void testBoundary_OrderAmountExactly100k() {
        // Arrange
        Double orderAmount = 100000.0; // Exactly 100k, NOT greater than
        Double weight = 1.0;
        String province = "Hà Nội";

        // Act
        Double actualFee = placeOrderService.calculateShippingFee(orderAmount, weight, province);

        // Assert
        assertEquals(22000.0, actualFee, 0.01, 
            "No subsidy at exactly 100,000 VND (not greater than)");
    }

    @Test
    @DisplayName("TC_Shipping_09: Boundary - Order Amount just above 100k (Subsidy applies)")
    void testBoundary_OrderAmountJustAbove100k() {
        // Arrange
        Double orderAmount = 100001.0; // Just above 100k, subsidy applies
        Double weight = 1.0;
        String province = "Hồ Chí Minh";

        // Act
        Double actualFee = placeOrderService.calculateShippingFee(orderAmount, weight, province);

        // Assert
        // 22,000 - 25,000 = -3,000 → 0
        assertEquals(0.0, actualFee, 0.01, 
            "Subsidy should apply just above 100,000 VND");
    }

    @Test
    @DisplayName("TC_Shipping_10: Large Weight - Main City")
    void testLargeWeight_MainCity() {
        // Arrange
        Double orderAmount = 50000.0;
        Double weight = 10.0;
        String province = "Hà Nội";

        // Act
        Double actualFee = placeOrderService.calculateShippingFee(orderAmount, weight, province);

        // Assert
        // 22,000 + ceil((10-3)/0.5) * 2,500 = 22,000 + 14 * 2,500 = 57,000
        assertEquals(57000.0, actualFee, 0.01, 
            "Fee for 10kg in Hà Nội should be 57,000 VND");
    }
}

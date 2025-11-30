package com.example.aims.service;

import org.springframework.stereotype.Service;

/**
 * Service for Place Order Use Case
 * Contains business logic for order processing
 */
@Service
public class PlaceOrderService {

    // Constants
    private static final Double MAIN_CITY_BASE_FEE = 22000.0;
    private static final Double OTHER_PROVINCE_BASE_FEE = 30000.0;
    private static final Double EXTRA_FEE_PER_UNIT = 2500.0;
    private static final Double MAIN_CITY_WEIGHT_THRESHOLD = 3.0;
    private static final Double OTHER_PROVINCE_WEIGHT_THRESHOLD = 0.5;
    private static final Double WEIGHT_UNIT = 0.5; // 0.5kg increments
    private static final Double SUBSIDY_THRESHOLD = 100000.0;
    private static final Double SUBSIDY_AMOUNT = 25000.0;

    /**
     * Calculate shipping fee based on order amount, weight, and province
     * 
     * Business Rules:
     * 1. Main cities (Hà Nội, Hồ Chí Minh):
     *    - Weight ≤ 3kg: 22,000 VND
     *    - Weight > 3kg: 22,000 + ceil((weight - 3) / 0.5) * 2,500 VND
     * 
     * 2. Other provinces:
     *    - Weight ≤ 0.5kg: 30,000 VND
     *    - Weight > 0.5kg: 30,000 + ceil((weight - 0.5) / 0.5) * 2,500 VND
     * 
     * 3. Subsidy: If orderAmount > 100,000 VND, deduct 25,000 VND (min fee = 0)
     * 
     * @param orderAmount Subtotal of the order in VND
     * @param weight Total weight of the order in kg
     * @param province Delivery province name
     * @return Calculated shipping fee in VND
     */
    public Double calculateShippingFee(Double orderAmount, Double weight, String province) {
        // Determine if province is a main city
        boolean isMainCity = isMainCity(province);
        
        // Calculate base fee and extra fee based on location
        Double shippingFee;
        
        if (isMainCity) {
            // Main city logic
            if (weight <= MAIN_CITY_WEIGHT_THRESHOLD) {
                shippingFee = MAIN_CITY_BASE_FEE;
            } else {
                Double extraWeight = weight - MAIN_CITY_WEIGHT_THRESHOLD;
                Double extraUnits = Math.ceil(extraWeight / WEIGHT_UNIT);
                Double extraFee = extraUnits * EXTRA_FEE_PER_UNIT;
                shippingFee = MAIN_CITY_BASE_FEE + extraFee;
            }
        } else {
            // Other provinces logic
            if (weight <= OTHER_PROVINCE_WEIGHT_THRESHOLD) {
                shippingFee = OTHER_PROVINCE_BASE_FEE;
            } else {
                Double extraWeight = weight - OTHER_PROVINCE_WEIGHT_THRESHOLD;
                Double extraUnits = Math.ceil(extraWeight / WEIGHT_UNIT);
                Double extraFee = extraUnits * EXTRA_FEE_PER_UNIT;
                shippingFee = OTHER_PROVINCE_BASE_FEE + extraFee;
            }
        }
        
        // Apply subsidy if order amount > 100,000 VND
        if (orderAmount > SUBSIDY_THRESHOLD) {
            shippingFee = shippingFee - SUBSIDY_AMOUNT;
        }
        
        // Ensure fee is not negative (minimum = 0)
        return Math.max(0.0, shippingFee);
    }
    
    /**
     * Check if the province is a main city (Hà Nội or Hồ Chí Minh)
     * 
     * @param province Province name
     * @return true if main city, false otherwise
     */
    private boolean isMainCity(String province) {
        return "Hà Nội".equalsIgnoreCase(province) || 
               "Hồ Chí Minh".equalsIgnoreCase(province);
    }
}

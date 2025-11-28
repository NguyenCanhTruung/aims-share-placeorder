package com.example.aims.dto;

import lombok.Data;
import java.util.List;

@Data
public class PlaceOrderRequest {
    
    private DeliveryInfoDTO deliveryInfo;
    private List<OrderItemDTO> items;
    
    @Data
    public static class DeliveryInfoDTO {
        private String name;
        private String phone;
        private String address;
        private String province;
        private String instructions;
    }
    
    @Data
    public static class OrderItemDTO {
        private Long mediaId;
        private Integer quantity;
    }
}

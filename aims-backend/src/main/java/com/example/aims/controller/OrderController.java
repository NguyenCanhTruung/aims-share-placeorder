package com.example.aims.controller;

import com.example.aims.dto.OrderRequestDTO;
import com.example.aims.dto.OrderResponseDTO;
import com.example.aims.dto.PlaceOrderRequest;
import com.example.aims.entity.Order;
import com.example.aims.service.OrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.stream.Collectors;

/**
 * PRESENTATION LAYER - Order Controller
 * Responsible for:
 * - Handling HTTP requests
 * - Input validation (@Valid)
 * - DTO mapping
 * - Response formatting
 * - NO business logic here
 */
@RestController
@RequestMapping("/api/v1/orders")
@RequiredArgsConstructor
public class OrderController {
    
    private final OrderService orderService; // Dependency on Business Logic Layer
    
    /**
     * Place order endpoint
     * POST /api/v1/orders
     */
    @PostMapping
    public ResponseEntity<?> createOrder(@Valid @RequestBody OrderRequestDTO orderRequest) {
        try {
            // Map DTO to Service request (Presentation Layer responsibility)
            PlaceOrderRequest serviceRequest = mapToServiceRequest(orderRequest);
            
            // Delegate to Service Layer (Business Logic)
            Order order = orderService.placeOrder(serviceRequest);
            
            // Map to Response DTO (Presentation Layer responsibility)
            OrderResponseDTO response = new OrderResponseDTO(
                order.getId(),
                "Order placed successfully",
                order.getTotalAmount()
            );
            
            return ResponseEntity.status(HttpStatus.CREATED).body(response); // 201 Created
            
        } catch (IllegalArgumentException e) {
            // Handle invalid input (e.g., media not found)
            return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(new ErrorResponse(e.getMessage()));
                
        } catch (IllegalStateException e) {
            // Handle business rule violations (e.g., insufficient stock)
            return ResponseEntity
                .status(HttpStatus.BAD_REQUEST)
                .body(new ErrorResponse(e.getMessage()));
                
        } catch (Exception e) {
            // Handle unexpected errors
            return ResponseEntity
                .status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new ErrorResponse("An unexpected error occurred"));
        }
    }
    
    /**
     * Helper: Map OrderRequestDTO to PlaceOrderRequest
     * (Presentation Layer responsibility - DTO transformation)
     */
    private PlaceOrderRequest mapToServiceRequest(OrderRequestDTO orderRequest) {
        PlaceOrderRequest serviceRequest = new PlaceOrderRequest();
        
        // Map delivery info
        PlaceOrderRequest.DeliveryInfoDTO deliveryInfo = new PlaceOrderRequest.DeliveryInfoDTO();
        deliveryInfo.setName(orderRequest.getName());
        deliveryInfo.setPhone(orderRequest.getPhone());
        deliveryInfo.setAddress(orderRequest.getAddress());
        deliveryInfo.setProvince(orderRequest.getProvince());
        deliveryInfo.setInstructions(orderRequest.getInstruction());
        serviceRequest.setDeliveryInfo(deliveryInfo);
        
        // Map items
        serviceRequest.setItems(
            orderRequest.getItems().stream()
                .map(item -> {
                    PlaceOrderRequest.OrderItemDTO orderItem = new PlaceOrderRequest.OrderItemDTO();
                    orderItem.setMediaId(item.getMediaId());
                    orderItem.setQuantity(item.getQuantity());
                    return orderItem;
                })
                .collect(Collectors.toList())
        );
        
        return serviceRequest;
    }
    
    /**
     * Error response DTO
     */
    @lombok.Data
    @lombok.AllArgsConstructor
    static class ErrorResponse {
        private String error;
    }
}

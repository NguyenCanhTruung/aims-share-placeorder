package com.example.aims.controller;

import com.example.aims.entity.Order;
import com.example.aims.service.OrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/payment")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:5173") // Allow Frontend to access
public class PaymentController {

    private final OrderService orderService;

    /**
     * Complete payment and mark order as PAID
     * POST /api/v1/payment/complete/{orderId}
     * 
     * @param orderId Order ID to mark as paid
     * @return Success response with order details
     */
    @PostMapping("/complete/{orderId}")
    public ResponseEntity<?> completePayment(@PathVariable Long orderId) {
        try {
            // Mark order as paid
            Order order = orderService.markOrderAsPaid(orderId);
            
            // Build success response
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("message", "Payment confirmed successfully");
            response.put("orderId", order.getId());
            response.put("status", order.getStatus());
            response.put("totalAmount", order.getTotalAmount());
            
            return ResponseEntity.ok(response);
            
        } catch (IllegalArgumentException e) {
            // Order not found
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", e.getMessage());
            
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
            
        } catch (Exception e) {
            // Other errors
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", "Failed to complete payment: " + e.getMessage());
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(errorResponse);
        }
    }

    /**
     * Get order status (optional - for frontend to check payment status)
     * GET /api/v1/payment/status/{orderId}
     * 
     * @param orderId Order ID
     * @return Order status
     */
    @GetMapping("/status/{orderId}")
    public ResponseEntity<?> getPaymentStatus(@PathVariable Long orderId) {
        try {
            Order order = orderService.getOrderById(orderId)
                    .orElseThrow(() -> new IllegalArgumentException("Order not found"));
            
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("orderId", order.getId());
            response.put("status", order.getStatus());
            response.put("totalAmount", order.getTotalAmount());
            response.put("isPaid", "PAID".equals(order.getStatus()));
            
            return ResponseEntity.ok(response);
            
        } catch (IllegalArgumentException e) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("success", false);
            errorResponse.put("message", e.getMessage());
            
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(errorResponse);
        }
    }
}

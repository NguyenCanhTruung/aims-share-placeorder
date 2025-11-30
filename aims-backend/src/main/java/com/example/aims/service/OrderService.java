package com.example.aims.service;

import com.example.aims.dto.PlaceOrderRequest;
import com.example.aims.entity.*;
import com.example.aims.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

/**
 * BUSINESS LOGIC LAYER - Order Service
 * Responsible for:
 * - Order placement logic
 * - Shipping fee calculation
 * - VAT calculation
 * - Stock validation
 * - Inventory management
 */
@Service
@RequiredArgsConstructor
@Slf4j
public class OrderService {
    
    // Dependencies (Data Access Layer)
    private final MediaRepository mediaRepository;
    private final OrderRepository orderRepository;
    private final DeliveryInfoRepository deliveryInfoRepository;
    private final OrderMediaRepository orderMediaRepository;
    
    // Business constants
    private static final double VAT_RATE = 0.10; // 10%
    private static final double SUBSIDY_THRESHOLD = 100000.0; // VND
    private static final double SUBSIDY_AMOUNT = 25000.0; // VND
    
    /**
     * BUSINESS LOGIC: Place Order
     * - Validate stock
     * - Calculate fees
     * - Create order
     * - Update inventory
     */
    @Transactional
    public Order markOrderAsPaid(Long orderId) {
        // Find order by ID
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Order not found with ID: " + orderId));
        
        // Update status to PAID
        order.setStatus("PAID");
        
        // Save and return
        return orderRepository.save(order);
    }

    /**
     * Get order by ID
     * @param orderId Order ID
     * @return Order if found
     */
    public Optional<Order> getOrderById(Long orderId) {
        return orderRepository.findById(orderId);
    }
    
    @Transactional
    public Order placeOrder(PlaceOrderRequest request) {
        log.info("Processing order for customer: {}", request.getDeliveryInfo().getName());
        
        // Step 1: Validate stock and fetch media
        List<Media> mediaList = new ArrayList<>();
        double subtotal = 0.0;
        double totalWeight = 0.0;
        
        for (PlaceOrderRequest.OrderItemDTO item : request.getItems()) {
            Media media = mediaRepository.findById(item.getMediaId())
                    .orElseThrow(() -> new IllegalArgumentException(
                            "Media not found with ID: " + item.getMediaId()));
            
            // Business Rule: Validate stock availability
            if (!hasStock(media, item.getQuantity())) {
                throw new IllegalStateException(
                        String.format("Insufficient stock for '%s'. Available: %d, Requested: %d",
                                media.getTitle(), media.getQuantity(), item.getQuantity()));
            }
            
            mediaList.add(media);
            subtotal += calculateItemSubtotal(media.getPrice(), item.getQuantity());
            totalWeight += calculateItemWeight(media.getWeight(), item.getQuantity());
        }
        
        // Step 2: Calculate fees (Business Logic)
        double vat = calculateVAT(subtotal);
        double shippingFee = calculateShippingFee(
                totalWeight, 
                request.getDeliveryInfo().getProvince(), 
                subtotal);
        double finalTotal = calculateFinalTotal(subtotal, vat, shippingFee);
        
        log.info("Order calculation - Subtotal: {}, VAT: {}, Shipping: {}, Total: {}", 
                subtotal, vat, shippingFee, finalTotal);
        
        // Step 3: Create and save DeliveryInfo (Data Access)
        DeliveryInfo deliveryInfo = createDeliveryInfo(request.getDeliveryInfo(), shippingFee);
        deliveryInfo = deliveryInfoRepository.save(deliveryInfo);
        
        // Step 4: Create and save Order
        Order order = createOrder(finalTotal, deliveryInfo);
        order = orderRepository.save(order);
        
        // Step 5: Create OrderMedia records and update stock
        List<OrderMedia> orderMediaList = createOrderMediaList(order, request.getItems(), mediaList);
        orderMediaRepository.saveAll(orderMediaList);
        order.setOrderMediaList(orderMediaList);
        
        // Step 6: Update inventory (Business Logic)
        updateInventory(mediaList, request.getItems());
        
        // Step 7: Create Invoice
        Invoice invoice = createInvoice(finalTotal, order);
        order.setInvoice(invoice);
        
        log.info("Order placed successfully. Order ID: {}", order.getId());
        return orderRepository.save(order);
    }
    
    /**
     * BUSINESS LOGIC: Check stock availability
     */
    private boolean hasStock(Media media, Integer requestedQuantity) {
        return media.getQuantity() >= requestedQuantity;
    }
    
    /**
     * BUSINESS LOGIC: Calculate item subtotal
     */
    private double calculateItemSubtotal(Double price, Integer quantity) {
        return price * quantity;
    }
    
    /**
     * BUSINESS LOGIC: Calculate item weight
     */
    private double calculateItemWeight(Double weight, Integer quantity) {
        return (weight != null ? weight : 0.0) * quantity;
    }
    
    /**
     * BUSINESS LOGIC: Calculate VAT (10%)
     */
    private double calculateVAT(double subtotal) {
        return subtotal * VAT_RATE;
    }
    
    /**
     * BUSINESS LOGIC: Calculate final total
     */
    private double calculateFinalTotal(double subtotal, double vat, double shippingFee) {
        return subtotal + vat + shippingFee;
    }
    
    /**
     * BUSINESS LOGIC: Calculate shipping fee
     * Rules:
     * - Hà Nội/Hồ Chí Minh: First 3kg = 22,000 VND, +2,500/0.5kg
     * - Other provinces: First 0.5kg = 30,000 VND, +2,500/0.5kg
     * - Subsidy: -25,000 if subtotal > 100,000
     */
    private double calculateShippingFee(double totalWeight, String province, double subtotal) {
        double baseFee;
        
        String normalizedProvince = province.trim();
        boolean isMajorCity = normalizedProvince.equalsIgnoreCase("Hà Nội") 
                           || normalizedProvince.equalsIgnoreCase("Hồ Chí Minh");
        
        if (isMajorCity) {
            baseFee = 22000.0;
            if (totalWeight > 3.0) {
                double extraWeight = totalWeight - 3.0;
                int extraUnits = (int) Math.ceil(extraWeight / 0.5);
                baseFee += extraUnits * 2500.0;
            }
        } else {
            baseFee = 30000.0;
            if (totalWeight > 0.5) {
                double extraWeight = totalWeight - 0.5;
                int extraUnits = (int) Math.ceil(extraWeight / 0.5);
                baseFee += extraUnits * 2500.0;
            }
        }
        
        // Apply subsidy if applicable
        if (subtotal > SUBSIDY_THRESHOLD) {
            baseFee -= SUBSIDY_AMOUNT;
        }
        
        return Math.max(0, baseFee);
    }
    
    /**
     * Helper: Create DeliveryInfo entity
     */
    private DeliveryInfo createDeliveryInfo(PlaceOrderRequest.DeliveryInfoDTO dto, double shippingFee) {
        DeliveryInfo deliveryInfo = new DeliveryInfo();
        deliveryInfo.setName(dto.getName());
        deliveryInfo.setPhone(dto.getPhone());
        deliveryInfo.setAddress(dto.getAddress());
        deliveryInfo.setProvince(dto.getProvince());
        deliveryInfo.setInstructions(dto.getInstructions());
        deliveryInfo.setShippingFee(shippingFee);
        return deliveryInfo;
    }
    
    /**
     * Helper: Create Order entity
     */
    private Order createOrder(double totalAmount, DeliveryInfo deliveryInfo) {
        Order order = new Order();
        order.setDate(LocalDateTime.now());
        order.setStatus("PENDING");
        order.setTotalAmount(totalAmount);
        order.setDeliveryInfo(deliveryInfo);
        return order;
    }
    
    /**
     * Helper: Create OrderMedia list
     */
    private List<OrderMedia> createOrderMediaList(Order order, 
                                                   List<PlaceOrderRequest.OrderItemDTO> items,
                                                   List<Media> mediaList) {
        List<OrderMedia> orderMediaList = new ArrayList<>();
        for (int i = 0; i < items.size(); i++) {
            PlaceOrderRequest.OrderItemDTO itemDTO = items.get(i);
            Media media = mediaList.get(i);
            
            OrderMedia orderMedia = new OrderMedia();
            orderMedia.setOrder(order);
            orderMedia.setMedia(media);
            orderMedia.setQuantity(itemDTO.getQuantity());
            orderMedia.setPrice(media.getPrice());
            orderMediaList.add(orderMedia);
        }
        return orderMediaList;
    }
    
    /**
     * BUSINESS LOGIC: Update inventory after order
     */
    private void updateInventory(List<Media> mediaList, List<PlaceOrderRequest.OrderItemDTO> items) {
        for (int i = 0; i < items.size(); i++) {
            Media media = mediaList.get(i);
            Integer orderedQuantity = items.get(i).getQuantity();
            
            // Business rule: Decrement stock
            media.setQuantity(media.getQuantity() - orderedQuantity);
            mediaRepository.save(media);
            
            log.info("Updated stock for '{}': {} remaining", media.getTitle(), media.getQuantity());
        }
    }
    
    /**
     * Helper: Create Invoice entity
     */
    private Invoice createInvoice(double totalAmount, Order order) {
        Invoice invoice = new Invoice();
        invoice.setTotalAmount(totalAmount);
        invoice.setStatus("UNPAID");
        invoice.setOrder(order);
        return invoice;
    }
    
    /**
     * BUSINESS LOGIC: Get all orders
     */
    public List<Order> getAllOrders() {
        return orderRepository.findAll();
    }
    
    /**
     * BUSINESS LOGIC: Get orders by status
     */
    public List<Order> getOrdersByStatus(String status) {
        if (status == null || status.trim().isEmpty()) {
            return getAllOrders();
        }
        return orderRepository.findByStatus(status.toUpperCase());
    }
}

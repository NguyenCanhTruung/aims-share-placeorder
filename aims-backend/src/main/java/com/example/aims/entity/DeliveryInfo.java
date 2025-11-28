package com.example.aims.entity;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@NoArgsConstructor
public class DeliveryInfo {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    @Column(nullable = false)
    private String phone;
    
    @Column(nullable = false)
    private String address;
    
    private String province;
    private String instructions;
    
    @Column(nullable = false)
    private Double shippingFee;
    
    @OneToOne(mappedBy = "deliveryInfo")
    private Order order;
}

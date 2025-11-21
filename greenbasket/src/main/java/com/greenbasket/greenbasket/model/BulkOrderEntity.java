package com.greenbasket.greenbasket.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;

@Entity
@Table(name = "bulk_orders")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class BulkOrderEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String fullName;

    @Column(nullable = false)
    private String businessType;

    @Column(nullable = false, length = 1000)
    private String vegetables;

    @Column(nullable = false)
    private String quantity;

    @Column(nullable = false)
    private String deliveryArea;

    @Column(nullable = false)
    private String phoneNumber;

    @Column(length = 2000)
    private String notes;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
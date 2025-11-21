package com.greenbasket.greenbasket.controller;

import com.greenbasket.greenbasket.dto.ApiResponse;
import com.greenbasket.greenbasket.dto.BulkOrderDTO;
import com.greenbasket.greenbasket.model.BulkOrderEntity;
import com.greenbasket.greenbasket.service.BulkOrderService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bulk-orders")
@RequiredArgsConstructor
public class BulkOrderController {

    private final BulkOrderService bulkOrderService;

    @PostMapping
    public ResponseEntity<ApiResponse> createBulkOrder(
            @Valid @RequestBody BulkOrderDTO orderDTO) {

        BulkOrderEntity order = bulkOrderService.createBulkOrder(orderDTO);

        return ResponseEntity.status(HttpStatus.CREATED).body(new ApiResponse<>(
                true,
                "Order placed successfully! We'll contact you soon.",
                order
        ));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<BulkOrderEntity>>> getAllOrders() {
        List<BulkOrderEntity> orders = bulkOrderService.getAllOrders();
        return ResponseEntity.ok(new ApiResponse<>(
                true,
                "Orders retrieved successfully",
                orders
        ));
    }

}
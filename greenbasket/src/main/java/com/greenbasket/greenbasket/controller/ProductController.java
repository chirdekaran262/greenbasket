package com.greenbasket.greenbasket.controller;

import com.greenbasket.greenbasket.dto.ApiResponse;
import com.greenbasket.greenbasket.dto.ProductDTO;
import com.greenbasket.greenbasket.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @GetMapping
    public ResponseEntity<ApiResponse<List<ProductDTO>>> getAllProducts(
            @RequestParam(required = false) String category) {

        List<ProductDTO> products = (category != null && !category.isEmpty())
                ? productService.getProductsByCategory(category)
                : productService.getAllProducts();

        return ResponseEntity.ok(new ApiResponse<>(
                true,
                "Products retrieved successfully",
                products
        ));
    }


    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse> getProductById(@PathVariable Long id) {
        ProductDTO product = productService.getProductById(id);
        return ResponseEntity.ok(new ApiResponse<>(
                true,
                "Product retrieved successfully",
                product
        ));
    }
}

package com.greenbasket.greenbasket.service;

import com.greenbasket.greenbasket.dto.ProductDTO;

import java.util.List;

public interface ProductService {
    List<ProductDTO> getAllProducts();
    List<ProductDTO> getProductsByCategory(String category);
    ProductDTO getProductById(Long id);
}

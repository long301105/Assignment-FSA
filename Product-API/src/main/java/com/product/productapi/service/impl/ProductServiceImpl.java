package com.product.productapi.service.impl;

import com.product.productapi.dto.response.ProductResponse;
import com.product.productapi.repository.ProductRepository;
import com.product.productapi.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;

    @Override
    public ProductResponse getProductDetail(Long id) {
        return productRepository.findById(id)
                .map(ProductResponse::fromEntity)
                .orElse(null);
    }

    @Override
    public List<ProductResponse> searchProducts(String name) {
        return productRepository.findByProductNameContainingIgnoreCase(name)
                .stream()
                .map(ProductResponse::fromEntity)
                .toList();
    }
}

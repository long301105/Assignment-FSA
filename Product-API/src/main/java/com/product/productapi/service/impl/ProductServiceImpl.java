package com.product.productapi.service.impl;

import com.product.productapi.dto.request.ProductRequest;
import com.product.productapi.dto.response.ProductResponse;
import com.product.productapi.entity.Category;
import com.product.productapi.entity.Product;
import com.product.productapi.exceptions.AppException;
import com.product.productapi.repository.CategoryRepository;
import com.product.productapi.repository.ProductRepository;
import com.product.productapi.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;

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



    @Override
    public List<ProductResponse> getAllProducts() {
        return productRepository.findByDeletedFalse()
                .stream()
                .map(ProductResponse::fromEntity)
                .toList();
    }

//    @Override
//    public ProductResponse getProductById(Long id) {
//        Product product = productRepository.findByIdAndDeletedFalse(id)
//                .orElseThrow(() ->
//                        new AppException(HttpStatus.NOT_FOUND, "Product not found")
//                );
//
//        return ProductResponse.fromEntity(product);
//    }

    @PreAuthorize("hasRole('ADMIN')")
    @Override
    public ProductResponse createProduct(ProductRequest request) {

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() ->
                        new AppException(HttpStatus.NOT_FOUND, "Category not found")
                );

        Product product = Product.builder()
                .productName(request.getProductName())
                .price(request.getPrice())
                .stockQuantity(request.getStockQuantity())
                .imageUrl(request.getImageUrl())
                .description(request.getDescription())
                .category(category)
                .deleted(false)
                .build();

        Product saved = productRepository.save(product);
        return ProductResponse.fromEntity(saved);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @Override
    public ProductResponse updateProduct(Long id, ProductRequest request) {

        Product existing = productRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() ->
                        new AppException(HttpStatus.NOT_FOUND, "Product not found")
                );

        existing.setProductName(request.getProductName());
        existing.setPrice(request.getPrice());
        existing.setStockQuantity(request.getStockQuantity());
        existing.setImageUrl(request.getImageUrl());
        existing.setDescription(request.getDescription());

        // nếu có categoryId
        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() ->
                            new AppException(HttpStatus.NOT_FOUND, "Category not found")
                    );
            existing.setCategory(category);
        }

        Product saved = productRepository.save(existing);
        return ProductResponse.fromEntity(saved);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @Override
    public void deleteProduct(Long id) {
        Product product = productRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() ->
                        new AppException(HttpStatus.NOT_FOUND, "Product not found")
                );

        product.setDeleted(true);
        productRepository.save(product);
    }
}

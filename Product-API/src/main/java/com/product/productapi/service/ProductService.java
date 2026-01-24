package com.product.productapi.service;

import com.product.productapi.dto.request.ProductRequest;
import com.product.productapi.dto.response.ProductResponse;
import com.product.productapi.entity.Product;

import java.util.List;

public interface ProductService {

    ProductResponse getProductDetail(Long id);

    List<ProductResponse> getProductsByCategory(Long categoryId);
    List<ProductResponse> getAllProducts();

//    ProductResponse getProductById(Long id);

    ProductResponse createProduct(ProductRequest request);

    ProductResponse updateProduct(Long id, ProductRequest request);


    void deleteProduct(Long id);
}

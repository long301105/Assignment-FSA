package com.product.productapi.service;

import com.product.productapi.dto.response.ProductResponse;

import java.util.List;

public interface ProductService {

    ProductResponse getProductDetail(Long id);

    List<ProductResponse> getProductsByCategory(Long categoryId);

}

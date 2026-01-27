package com.product.productapi.service;

import com.product.productapi.dto.request.ProductRequest;
import com.product.productapi.dto.response.ProductResponse;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

public interface ProductService {

    ProductResponse getProductDetail(Long id);

    List<ProductResponse> searchProducts(String name);

    List<ProductResponse> getAllProducts();


    ProductResponse createProduct(ProductRequest request) throws IOException;
    ProductResponse updateProduct(Long id, ProductRequest request, MultipartFile image) throws IOException;


    void deleteProduct(Long id);

    ProductResponse getProductByCategory(String categoryName);

}

package com.product.productapi.dto.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import org.springframework.web.multipart.MultipartFile;

@Data
@AllArgsConstructor
public class UpdateProductRequest {
    private String productName;
    private Long stockQuantity;
    private Double price;
    private MultipartFile image; // optional
    private String description;
    private Long categoryId;
}

package com.product.productapi.dto.response;

import com.product.productapi.entity.Category;
import com.product.productapi.entity.Product;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ViewFilterResponse {
    private Long id;
    private String productName;
    private Long stockQuantity;
    private Double price;
    private String imageUrl;
    private String description;
    private Category category;
    ;

    public static ViewFilterResponse fromEntity(Product product) {
        return ViewFilterResponse.builder()
                .id(product.getId())
                .productName(product.getProductName())
                .stockQuantity(product.getStockQuantity())
                .price(product.getPrice())
                .imageUrl(product.getImageUrl())
                .description(product.getDescription())
                .category(product.getCategory())
                .build();
    }
}


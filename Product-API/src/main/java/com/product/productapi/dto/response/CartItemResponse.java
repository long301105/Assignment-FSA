package com.product.productapi.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartItemResponse {
    private Long itemId;
    private Long productId;
    private String productName;
    private Double price;
    private String imageUrl;
    private Integer quantity;
    private Double subtotal;
}

package com.product.productapi.dto.response;

import com.product.productapi.entity.CartItem;
import com.product.productapi.entity.Product;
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

    public static CartItemResponse fromEntity(CartItem item) {
        Product product = item.getProduct();
        return CartItemResponse.builder()
                .itemId(item.getId())
                .productId(product.getId())
                .productName(product.getProductName())
                .price(product.getPrice())
                .imageUrl(product.getImageUrl())
                .quantity(item.getQuantity())
                .subtotal(product.getPrice() * item.getQuantity())
                .build();
    }
}

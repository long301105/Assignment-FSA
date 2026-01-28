package com.product.productapi.dto.response;

import com.product.productapi.entity.Cart;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;
import java.util.stream.Collectors;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartResponse {
    private Long cartId;
    private Integer totalItems;
    private Double totalPrice;
    private List<CartItemResponse> items;

    public static CartResponse fromEntity(Cart cart) {
        List<CartItemResponse> items = cart.getCartItems().stream()
                .map(CartItemResponse::fromEntity)
                .collect(Collectors.toList());

        int totalItems = items.stream()
                .mapToInt(CartItemResponse::getQuantity)
                .sum();

        double totalPrice = items.stream()
                .mapToDouble(CartItemResponse::getSubtotal)
                .sum();

        return CartResponse.builder()
                .cartId(cart.getId())
                .totalItems(totalItems)
                .totalPrice(totalPrice)
                .items(items)
                .build();
    }
}

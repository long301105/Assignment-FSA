package com.product.productapi.service;

import com.product.productapi.dto.request.CartItemRequest;
import com.product.productapi.dto.response.CartResponse;

public interface CartService {
    CartResponse addToCart(Long userId, CartItemRequest request);

    CartResponse getMyCart(Long userId);

    CartResponse updateCartItem(Long userId, Long itemId, Integer quantity);

    void removeCartItem(Long userId, Long itemId);

    void clearCart(Long userId);
}

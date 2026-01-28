package com.product.productapi.controllers;

import com.product.productapi.dto.request.CartItemRequest;
import com.product.productapi.dto.response.CartResponse;
import com.product.productapi.exceptions.AppException;
import com.product.productapi.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/cart")
@RequiredArgsConstructor
public class CartController {

    private final CartService cartService;

    private Long getCurrentUserId() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null || !authentication.isAuthenticated()) {
            throw new AppException(HttpStatus.UNAUTHORIZED, "Bạn cần đăng nhập để sử dụng giỏ hàng");
        }
        String userIdStr = (String) authentication.getPrincipal();
        try {
            return Long.parseLong(userIdStr);
        } catch (NumberFormatException e) {
            throw new AppException(HttpStatus.UNAUTHORIZED, "Token không hợp lệ");
        }
    }

    @PostMapping("/add")
    public ResponseEntity<CartResponse> addToCart(@Valid @RequestBody CartItemRequest request) {
        Long userId = getCurrentUserId();
        return ResponseEntity.ok(cartService.addToCart(userId, request));
    }

    @GetMapping
    public ResponseEntity<CartResponse> getMyCart() {
        Long userId = getCurrentUserId();
        return ResponseEntity.ok(cartService.getMyCart(userId));
    }

    @PutMapping("/item/{itemId}")
    public ResponseEntity<CartResponse> updateCartItem(
            @PathVariable Long itemId,
            @RequestParam Integer quantity) {
        Long userId = getCurrentUserId();
        return ResponseEntity.ok(cartService.updateCartItem(userId, itemId, quantity));
    }

    @DeleteMapping("/item/{itemId}")
    public ResponseEntity<String> removeCartItem(@PathVariable Long itemId) {
        Long userId = getCurrentUserId();
        cartService.removeCartItem(userId, itemId);
        return ResponseEntity.ok("Đã xóa sản phẩm khỏi giỏ hàng");
    }

    @DeleteMapping
    public ResponseEntity<String> clearCart() {
        Long userId = getCurrentUserId();
        cartService.clearCart(userId);
        return ResponseEntity.ok("Đã xóa toàn bộ giỏ hàng");
    }
}

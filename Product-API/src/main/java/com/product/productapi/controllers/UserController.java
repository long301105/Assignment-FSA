package com.product.productapi.controllers;


import com.product.productapi.configuration.JwtService;
import com.product.productapi.dto.response.UserResponse;
import com.product.productapi.entity.User;
import com.product.productapi.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    JwtService jwtService;
    @Autowired
    UserService userService;

    @GetMapping("/me")
    public UserResponse getProfile(HttpServletRequest request) {

        String authHeader = request.getHeader("Authorization");
        String token = authHeader.substring(7);

        String username = jwtService.extractUsername(token);
        User user = userService.getCurrentUser(username);

        return new UserResponse(
                user.getUsername(),
                user.getFullname(),
                user.getBirthday().toString(),
                user.getPhone()
        );
    }
}

package com.product.productapi.service;

import com.product.productapi.dto.request.LoginRequest;
import com.product.productapi.dto.request.RegisterRequest;
import com.product.productapi.dto.response.LoginResponse;
import com.product.productapi.dto.response.RegisterResponse;
import org.springframework.stereotype.Service;

@Service
public interface AuthService {

    LoginResponse login(LoginRequest loginRequest);

    RegisterResponse register(RegisterRequest registerRequest);

}

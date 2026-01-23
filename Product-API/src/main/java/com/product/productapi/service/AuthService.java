package com.product.productapi.service;

import com.product.productapi.dto.response.LoginResponse;
import com.product.productapi.dto.response.RegisterResponse;

public interface AuthService {

    LoginResponse login(LoginResponse loginResponse);

    RegisterResponse register(RegisterResponse registerResponse);

}

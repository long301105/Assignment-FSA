package com.product.productapi.service;

import com.product.productapi.entity.User;

public interface UserService {
    User getCurrentUser(String username);

}

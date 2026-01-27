package com.product.productapi.service.impl;

import com.product.productapi.entity.User;
import com.product.productapi.exceptions.AppException;
import com.product.productapi.repository.UserRepository;
import com.product.productapi.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class UserServerImpl implements UserService {
    @Autowired
    UserRepository userRepository;
    @Override
    public User getCurrentUser(String username) {
        return userRepository.findByUsername(username).
                orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND,"User not found"));
    }

}

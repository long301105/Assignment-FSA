package com.product.productapi.service.impl;

import com.product.productapi.configuration.JwtService;
import com.product.productapi.dto.request.LoginRequest;
import com.product.productapi.dto.request.RegisterRequest;
import com.product.productapi.dto.response.LoginResponse;
import com.product.productapi.dto.response.RegisterResponse;
import com.product.productapi.entity.User;
import com.product.productapi.enums.UserRole;
import com.product.productapi.exceptions.AppException;
import com.product.productapi.repository.UserRepository;
import com.product.productapi.service.AuthService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
public class AuthServiceImpl implements AuthService {

    @Autowired
    UserRepository userRepo;

    @Autowired
    PasswordEncoder passwordEncoder;

     @Autowired
    JwtService  jwtService;

    @Override
    public LoginResponse login(LoginRequest loginRequest) {
     User user = userRepo.findByUsername(loginRequest.getUsername())
             .orElseThrow(() -> new AppException(HttpStatus.BAD_REQUEST, "Tên đăng nhập không tồn tại"));

  boolean ok = passwordEncoder.matches(loginRequest.getPassword(), user.getPassword());
  if(!ok){
       throw  new AppException(HttpStatus.UNAUTHORIZED,"Tên đăng nhập hoặc mật khẩu sai");
  }

  String token = jwtService.generateToken(user);
        return LoginResponse.builder()
                .token(token)
                .username(user.getUsername())
                .role(user.getRole())
                .build();
    }



    @Override
    public RegisterResponse register(RegisterRequest registerRequest) {
        if (userRepo.existsByUsername(registerRequest.getUsername())) {
            throw new AppException(
                    HttpStatus.BAD_REQUEST, "Tên đăng nhập đã tồn tại"
            );
        }
        User users = User.builder()
                .username(registerRequest.getUsername())
                .password(passwordEncoder.encode(registerRequest.getPassword()))
                .fullname(registerRequest.getFullname())
                .phone(registerRequest.getPhone())
                .birthday(LocalDate.parse(registerRequest.getBirthdate()))
                .role(UserRole.USER)
                .build();
        User saveUser = userRepo.save(users);
        return new RegisterResponse(
                saveUser.getUsername(),
                saveUser.getFullname(),
                saveUser.getPhone()

        );
    }
}

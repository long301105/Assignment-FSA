package com.product.productapi.configuration;

import com.product.productapi.entity.User;
import com.product.productapi.enums.UserRole;
import com.product.productapi.repository.UserRepository;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDate;

@Configuration
public class DataInitializer {

    @Bean
    public org.springframework.boot.CommandLineRunner initAdmin(
            UserRepository userRepo,
            PasswordEncoder passwordEncoder
    ) {
        return args -> {
            if (!userRepo.existsByUsername("admin")) {

                User admin = User.builder()
                        .username("admin")
                        .password(passwordEncoder.encode("Admin@123"))
                        .fullname("Administrator")
                        .role(UserRole.ADMIN)
                        .birthday(LocalDate.of(2000, 1, 1))
                        .build();

                userRepo.save(admin);
            }
        };
    }
}

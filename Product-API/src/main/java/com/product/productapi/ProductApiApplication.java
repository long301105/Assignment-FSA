package com.product.productapi;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class ProductApiApplication {

    public static void main(String[] args) {
        // Hàm tải .env
        try {
            java.nio.file.Path path = java.nio.file.Paths.get(".env");
            if (java.nio.file.Files.exists(path)) {
                java.nio.file.Files.lines(path)
                        .filter(line -> line.contains("=") && !line.trim().startsWith("#"))
                        .forEach(line -> {
                            String[] parts = line.split("=", 2);
                            System.setProperty(parts[0].trim(), parts[1].trim());
                        });
            }
        } catch (Exception e) {
            System.err.println("Failed to load .env file: " + e.getMessage());
        }
        SpringApplication.run(ProductApiApplication.class, args);
    }

}

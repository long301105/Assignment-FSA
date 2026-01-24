package com.product.productapi.repository;

import com.product.productapi.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategoryId(Long categoryId);

    List<Product> findByDeletedFalse();

    Optional<Product> findByIdAndDeletedFalse(Long id);
}

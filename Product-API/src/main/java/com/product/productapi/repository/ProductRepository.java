package com.product.productapi.repository;

import com.product.productapi.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {
    List<Product> findByCategory_CateName(String categoryCateName);

    List<Product> findAllBy();

    List<Product> findByCategoryId(Long categoryId);
}

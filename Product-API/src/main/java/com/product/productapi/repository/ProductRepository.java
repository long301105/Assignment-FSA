package com.product.productapi.repository;

import com.product.productapi.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProductRepository extends JpaRepository<Product, Long> {

    List<Product> findByStatusTrue();

//    Optional<Product> findByIdAndStatusTrue(Long id);

    Optional<Product> findByIdAndStatusFalse(Long id);

    List<Product> findByProductNameContainingIgnoreCaseAndStatusTrue(String name);

//    List<Product> findByProductNameContainingIgnoreCase(String name);

    List<Product> findProductByCategory_CateName(String categoryName);

    boolean existsByCategory_IdAndStatusTrue(Long id);

    List<Product> findByCategory_IdAndStatusTrue(Long id);
}

package com.product.productapi.repository;

import com.product.productapi.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoryRepository extends JpaRepository<Category, Long> {

    Category findByCateName(String cateName);

}

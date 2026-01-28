package com.product.productapi.repository;

import com.product.productapi.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CategoryRepository extends JpaRepository<Category, Long> {

    Category findByCateName(String cateName);


    List<Category> findByIsDeletedTrue();

    List<Category> findByIsDeletedFalse();

    boolean existsByCateNameAndIsDeletedFalse(String categoryName);

}

package com.product.productapi.service;

import com.product.productapi.dto.request.CategoryRequest;
import com.product.productapi.dto.response.CategoryResponse;
import com.product.productapi.dto.response.ProductResponse;
import com.product.productapi.entity.Category;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public interface CategoryService {

    List<ProductResponse> getProductCategoryById(Long categoryId);

    CategoryResponse getCategoryByName(String categoryName);

    CategoryResponse createCategory(CategoryRequest categoryRequest);

    CategoryResponse updateCategory(Long id,CategoryRequest categoryRequest);

    CategoryResponse deleteCategory(Long id);

    List<CategoryResponse> getAllCategories();

    List<CategoryResponse> getActiveCategories();

    List<CategoryResponse> getInactiveCategories();

    CategoryResponse restoreCategory(Long id);

    boolean existsByName(String name);



}


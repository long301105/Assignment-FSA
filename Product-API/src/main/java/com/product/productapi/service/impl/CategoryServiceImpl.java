package com.product.productapi.service.impl;

import com.product.productapi.dto.request.CategoryRequest;
import com.product.productapi.dto.response.CategoryResponse;
import com.product.productapi.dto.response.ProductResponse;
import com.product.productapi.entity.Category;
import com.product.productapi.exceptions.AppException;
import com.product.productapi.repository.CategoryRepository;
import com.product.productapi.repository.ProductRepository;
import com.product.productapi.service.CategoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class CategoryServiceImpl implements CategoryService {

    @Autowired
    CategoryRepository categoryRepository;

    @Autowired
    ProductRepository productRepo;

    @Override
    public CategoryResponse getProductCategoryById(Long id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Category not found with id: " + id));
        List<ProductResponse> products = productRepo.findByCategory_IdAndStatusTrue(id)
                .stream()
                .map(ProductResponse::fromEntity)
                .toList();
        return mapToProductCateId(category, products);
    }

    @Override
    public CategoryResponse getCategoryByName(String categoryName) {
        Category category = categoryRepository.findByCateName(categoryName);
        if (category == null) {
            throw new AppException(HttpStatus.NOT_FOUND, "Category not found with name: " + categoryName);
        }
        return CategoryResponse.fromEntity(category);
    }

    @Override
    public CategoryResponse createCategory(CategoryRequest categoryRequest) {
        if (categoryRequest.getCategoryName() == null || categoryRequest.getCategoryName().trim().isEmpty()) {
            throw new AppException(HttpStatus.BAD_REQUEST, "Category name must not be empty");
        }

        Category existingCategory = categoryRepository.findByCateName(categoryRequest.getCategoryName());
        if (existingCategory != null) {
            if (!existingCategory.getIsDeleted()) {
                throw new AppException(HttpStatus.CONFLICT, "Category already exists with name: " + categoryRequest.getCategoryName());
            }
            // Restore deleted category
            existingCategory.setIsDeleted(false);
            return CategoryResponse.fromEntity(categoryRepository.save(existingCategory));
        }

        Category category = Category.builder()
                .cateName(categoryRequest.getCategoryName())
                .isDeleted(false)
                .build();

        Category savedCategory = categoryRepository.save(category);
        return CategoryResponse.fromEntity(savedCategory);
    }

    @Override
    public CategoryResponse updateCategory(Long id, CategoryRequest categoryRequest) {
        if (categoryRequest.getCategoryName() == null || categoryRequest.getCategoryName().trim().isEmpty()) {
            throw new AppException(HttpStatus.BAD_REQUEST, "Category name must not be empty");
        }

        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Category not found with id: " + id));

        // Check if another category with the same name exists
        Category existingCategory = categoryRepository.findByCateName(categoryRequest.getCategoryName());
        if (existingCategory != null && !existingCategory.getId().equals(id)) {
            throw new AppException(HttpStatus.CONFLICT, "Category already exists with name: " + categoryRequest.getCategoryName());
        }

        category.setCateName(categoryRequest.getCategoryName());
        Category updatedCategory = categoryRepository.save(category);
        return CategoryResponse.fromEntity(updatedCategory);
    }

    @Override
    public CategoryResponse deleteCategory(Long id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Category not found"));

        boolean hasProduct = productRepo.existsByCategory_IdAndStatusTrue(id);

        if(hasProduct) {
            throw new AppException(HttpStatus.CONFLICT,"Cannot delete category because it still contains products");
        }
        category.setIsDeleted(true);
        Category updatedCategory = categoryRepository.save(category);
        return CategoryResponse.fromEntity(updatedCategory);
    }


    @Override
    public List<CategoryResponse> getAllCategories() {
        return categoryRepository.findAll()
                .stream()
                .map(CategoryResponse::fromEntity)
                .toList();
    }

    @Override
    public List<CategoryResponse> getActiveCategories() {
        return categoryRepository.findByIsDeletedFalse().stream()
                .map(CategoryResponse::fromEntity)
                .toList();
    }

    @Override
    public List<CategoryResponse> getInactiveCategories() {
        return categoryRepository.findByIsDeletedTrue().stream()
                .map(CategoryResponse::fromEntity)
                .toList();
    }

    @Override
    public CategoryResponse restoreCategory(Long id) {
        Category category = categoryRepository.findById(id)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Category not found with id: " + id));

        if (!category.getIsDeleted()) {
            throw new AppException(HttpStatus.BAD_REQUEST, "Category is already active");
        }

        category.setIsDeleted(false);
        return CategoryResponse.fromEntity(categoryRepository.save(category));
    }

    @Override
    public boolean existsByName(String name) {
        return categoryRepository.existsByCateNameAndIsDeletedFalse(name);
    }

    private CategoryResponse mapToProductCateId(Category category, List<ProductResponse> products) {
        return CategoryResponse.builder()
                .id(category.getId())
                .name(category.getCateName())
                .isDeleted(category.getIsDeleted())
                .products(products)
                .build();
    }

}

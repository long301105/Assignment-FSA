package com.product.productapi.service;

import com.product.productapi.dto.request.CategoryRequest;
import com.product.productapi.dto.response.CategoryResponse;
import com.product.productapi.entity.Category;
import com.product.productapi.repository.CategoryRepository;
import com.product.productapi.service.impl.CategoryServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CategoryServiceImplTest {

    @Mock
    private CategoryRepository categoryRepository;

    @InjectMocks
    private CategoryServiceImpl categoryService;

    private Category category;
    private CategoryRequest categoryRequest;

    @BeforeEach
    void setUp() {
        category = Category.builder()
                .id(1L)
                .cateName("Electronics")
                .status(true)
                .build();

        categoryRequest = CategoryRequest.builder()
                .categoryName("Electronics")
                .build();
    }

    @Nested
    @DisplayName("getCategoryById Tests")
    class GetCategoryByIdTests {

        @Test
        @DisplayName("Should return category when found")
        void getCategoryByIdTestPositive() {

            when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));

            CategoryResponse response = categoryService.getCategoryById(1L);

            assertEquals(1L, response.getId());
        }

        @Test
        @DisplayName("Should return null when category not found")
        void getCategoryByIdNegative() {

            when(categoryRepository.findById(anyLong())).thenReturn(Optional.empty());

            CategoryResponse response = categoryService.getCategoryById(999L);


            assertNull(response);
        }
    }

    @Nested
    @DisplayName("getCategoryByName Tests")
    class GetCategoryByNameTests {

        @Test
        @DisplayName("Should return category when found by name")
        void CategoryExistsPositive() {
            when(categoryRepository.findByCateName("Electronics")).thenReturn(category);

            CategoryResponse response = categoryService.getCategoryByName("Electronics");

            assertEquals("Electronics", response.getName());
        }

        @Test
        @DisplayName("Should return null when category not found by name")
        void CategoryExistsNegative() {

            when(categoryRepository.findByCateName("NonExistent")).thenReturn(null);

            CategoryResponse response = categoryService.getCategoryByName("NonExistent");

            assertNull(response);
        }
    }

    @Nested
    @DisplayName("createCategory Tests")
    class CreateCategoryTests {

        @Test
        @DisplayName("Should create new category when name does not exist")
        void CateNameExistsPositive() {

            CategoryRequest newRequest = CategoryRequest.builder()
                    .categoryName("NewCategory")
                    .build();
            Category newCategory = Category.builder()
                    .id(2L)
                    .cateName("NewCategory")
                    .status(true)
                    .build();
            when(categoryRepository.findByCateName("NewCategory")).thenReturn(null);
            when(categoryRepository.save(any(Category.class))).thenReturn(newCategory);

            CategoryResponse response = categoryService.createCategory(newRequest);

            verify(categoryRepository, times(1)).save(any(Category.class));
        }

        @Test
        @DisplayName("Should reactivate category when name already exists")
        void CateNameExistsNegative() {

            Category inactiveCategory = Category.builder()
                    .id(1L)
                    .cateName("Electronics")
                    .status(false)
                    .build();
            when(categoryRepository.findByCateName("Electronics")).thenReturn(inactiveCategory);
            when(categoryRepository.save(any(Category.class))).thenReturn(inactiveCategory);

            CategoryResponse response = categoryService.createCategory(categoryRequest);

            assertTrue(inactiveCategory.getStatus());
        }
    }

    @Nested
    @DisplayName("updateCategory Tests")
    class UpdateCategoryTests {

        @Test
        @DisplayName("Should update category when found")
        void CateExistsPositive() {

            CategoryRequest updateRequest = CategoryRequest.builder()
                    .categoryName("Updated Electronics")
                    .build();
            Category updatedCategory = Category.builder()
                    .id(1L)
                    .cateName("Updated Electronics")
                    .status(true)
                    .build();
            when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));
            when(categoryRepository.save(any(Category.class))).thenReturn(updatedCategory);

            CategoryResponse response = categoryService.updateCategory(1L, updateRequest);

            verify(categoryRepository, times(1)).save(any(Category.class));
        }

        @Test
        @DisplayName("Should return null when category not found for update")
        void CategoryExistNegative() {

            when(categoryRepository.findById(anyLong())).thenReturn(Optional.empty());

            CategoryResponse response = categoryService.updateCategory(999L, categoryRequest);

            assertNull(response);
        }
    }

    @Nested
    @DisplayName("deleteCategory Tests")
    class DeleteCategoryTests {

        @Test
        @DisplayName("Should soft delete category by setting status to false")
        void DelCateExistsPositive() {

            when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));
            when(categoryRepository.save(any(Category.class))).thenReturn(category);

            CategoryResponse response = categoryService.deleteCategory(1L);

            assertFalse(category.getStatus());
        }

        @Test
        @DisplayName("Should return null when category not found for delete")
        void DelCateExistNegative() {

            when(categoryRepository.findById(anyLong())).thenReturn(Optional.empty());

            CategoryResponse response = categoryService.deleteCategory(999L);

            assertNull(response);
        }
    }

    @Nested
    @DisplayName("getAllCategories Tests")
    class GetAllCategoriesTests {

        @Test
        @DisplayName("Should return all categories")
        void getAllCategoriesPositive() {

            Category category2 = Category.builder()
                    .id(2L)
                    .cateName("Clothing")
                    .status(true)
                    .build();
            List<Category> categories = Arrays.asList(category, category2);
            when(categoryRepository.findAll()).thenReturn(categories);

            List<CategoryResponse> responses = categoryService.getAllCategories();

            assertEquals(2, responses.size());
        }

        @Test
        @DisplayName("Should return empty list when no categories exist")
        void getAllCategoriesNegative() {

            when(categoryRepository.findAll()).thenReturn(Collections.emptyList());

            List<CategoryResponse> responses = categoryService.getAllCategories();

            assertTrue(responses.isEmpty());
        }
    }

    @Nested
    @DisplayName("getActiveCategories Tests")
    class GetActiveCategoriesTests {

        @Test
        @DisplayName("Should return only active categories")
        void getActiveCategories() {

            List<Category> activeCategories = List.of(category);
            when(categoryRepository.findByStatusTrue()).thenReturn(activeCategories);


            List<CategoryResponse> responses = categoryService.getActiveCategories();


            assertEquals(1, responses.size());
        }
    }

    @Nested
    @DisplayName("getInactiveCategories Tests")
    class GetInactiveCategoriesTests {

        @Test
        @DisplayName("Should return only inactive categories")
        void getInactiveCategories() {

            Category inactiveCategory = Category.builder()
                    .id(2L)
                    .cateName("Old Category")
                    .status(false)
                    .build();
            List<Category> inactiveCategories = List.of(inactiveCategory);
            when(categoryRepository.findByStatusFalse()).thenReturn(inactiveCategories);

            List<CategoryResponse> responses = categoryService.getInactiveCategories();

            assertEquals(1, responses.size());
        }
    }

    @Nested
    @DisplayName("restoreCategory Tests")
    class RestoreCategoryTests {

        @Test
        @DisplayName("Should restore category by setting status to true")
        void RestoreCategoryPositive() {

            Category inactiveCategory = Category.builder()
                    .id(1L)
                    .cateName("Electronics")
                    .status(false)
                    .build();
            when(categoryRepository.findById(1L)).thenReturn(Optional.of(inactiveCategory));
            when(categoryRepository.save(any(Category.class))).thenReturn(inactiveCategory);

            CategoryResponse response = categoryService.restoreCategory(1L);
            assertTrue(inactiveCategory.getStatus());
        }

        @Test
        @DisplayName("Should return null when category not found for restore")
        void RestoreCategoryNegative() {

            when(categoryRepository.findById(anyLong())).thenReturn(Optional.empty());

            CategoryResponse response = categoryService.restoreCategory(999L);

            assertNull(response);
        }
    }

    @Nested
    @DisplayName("existsByName Tests")
    class ExistsByNameTests {

        @Test
        @DisplayName("Should return true when active category with name exists")
        void ActiveCategoryExistsTest() {
            // Arrange
            when(categoryRepository.existsByCateNameAndStatusTrue("Electronics")).thenReturn(true);

            boolean exists = categoryService.existsByName("Electronics");

            assertTrue(exists);
        }

        @Test
        @DisplayName("Should return false when no active category with name exists")
        void ActiveCategoryNotExistsTest() {

            when(categoryRepository.existsByCateNameAndStatusTrue("NonExistent")).thenReturn(false);

            boolean exists = categoryService.existsByName("NonExistent");

            assertFalse(exists);
        }
    }
}

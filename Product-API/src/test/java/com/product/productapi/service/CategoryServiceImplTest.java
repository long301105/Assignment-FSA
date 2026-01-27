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
        void getCategoryById_WhenCategoryExists_ReturnsCategoryResponse() {
            // Arrange
            when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));

            // Act
            CategoryResponse response = categoryService.getCategoryById(1L);

            // Assert
            assertNotNull(response);
            assertEquals(1L, response.getId());
            assertEquals("Electronics", response.getName());
            verify(categoryRepository, times(1)).findById(1L);
        }

        @Test
        @DisplayName("Should return null when category not found")
        void getCategoryById_WhenCategoryNotFound_ReturnsNull() {
            // Arrange
            when(categoryRepository.findById(anyLong())).thenReturn(Optional.empty());

            // Act
            CategoryResponse response = categoryService.getCategoryById(999L);

            // Assert
            assertNull(response);
            verify(categoryRepository, times(1)).findById(999L);
        }
    }

    @Nested
    @DisplayName("getCategoryByName Tests")
    class GetCategoryByNameTests {

        @Test
        @DisplayName("Should return category when found by name")
        void getCategoryByName_WhenCategoryExists_ReturnsCategoryResponse() {
            // Arrange
            when(categoryRepository.findByCateName("Electronics")).thenReturn(category);

            // Act
            CategoryResponse response = categoryService.getCategoryByName("Electronics");

            // Assert
            assertNotNull(response);
            assertEquals("Electronics", response.getName());
            verify(categoryRepository, times(1)).findByCateName("Electronics");
        }

        @Test
        @DisplayName("Should return null when category not found by name")
        void getCategoryByName_WhenCategoryNotFound_ReturnsNull() {
            // Arrange
            when(categoryRepository.findByCateName("NonExistent")).thenReturn(null);

            // Act
            CategoryResponse response = categoryService.getCategoryByName("NonExistent");

            // Assert
            assertNull(response);
        }
    }

    @Nested
    @DisplayName("createCategory Tests")
    class CreateCategoryTests {

        @Test
        @DisplayName("Should create new category when name does not exist")
        void createCategory_WhenNameNotExists_CreatesNewCategory() {
            // Arrange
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

            // Act
            CategoryResponse response = categoryService.createCategory(newRequest);

            // Assert
            assertNotNull(response);
            assertEquals("NewCategory", response.getName());
            verify(categoryRepository, times(1)).save(any(Category.class));
        }

        @Test
        @DisplayName("Should reactivate category when name already exists")
        void createCategory_WhenNameExists_ReactivatesCategory() {
            // Arrange
            Category inactiveCategory = Category.builder()
                    .id(1L)
                    .cateName("Electronics")
                    .status(false)
                    .build();
            when(categoryRepository.findByCateName("Electronics")).thenReturn(inactiveCategory);
            when(categoryRepository.save(any(Category.class))).thenReturn(inactiveCategory);

            // Act
            CategoryResponse response = categoryService.createCategory(categoryRequest);

            // Assert
            assertNotNull(response);
            assertTrue(inactiveCategory.getStatus());
            verify(categoryRepository, times(1)).save(inactiveCategory);
        }
    }

    @Nested
    @DisplayName("updateCategory Tests")
    class UpdateCategoryTests {

        @Test
        @DisplayName("Should update category when found")
        void updateCategory_WhenCategoryExists_UpdatesCategory() {
            // Arrange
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

            // Act
            CategoryResponse response = categoryService.updateCategory(1L, updateRequest);

            // Assert
            assertNotNull(response);
            assertEquals("Updated Electronics", response.getName());
            verify(categoryRepository, times(1)).save(any(Category.class));
        }

        @Test
        @DisplayName("Should return null when category not found for update")
        void updateCategory_WhenCategoryNotFound_ReturnsNull() {
            // Arrange
            when(categoryRepository.findById(anyLong())).thenReturn(Optional.empty());

            // Act
            CategoryResponse response = categoryService.updateCategory(999L, categoryRequest);

            // Assert
            assertNull(response);
            verify(categoryRepository, never()).save(any());
        }
    }

    @Nested
    @DisplayName("deleteCategory Tests")
    class DeleteCategoryTests {

        @Test
        @DisplayName("Should soft delete category by setting status to false")
        void deleteCategory_WhenCategoryExists_SetsStatusToFalse() {
            // Arrange
            when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));
            when(categoryRepository.save(any(Category.class))).thenReturn(category);

            // Act
            CategoryResponse response = categoryService.deleteCategory(1L);

            // Assert
            assertNotNull(response);
            assertFalse(category.getStatus());
            verify(categoryRepository, times(1)).save(category);
        }

        @Test
        @DisplayName("Should return null when category not found for delete")
        void deleteCategory_WhenCategoryNotFound_ReturnsNull() {
            // Arrange
            when(categoryRepository.findById(anyLong())).thenReturn(Optional.empty());

            // Act
            CategoryResponse response = categoryService.deleteCategory(999L);

            // Assert
            assertNull(response);
            verify(categoryRepository, never()).save(any());
        }
    }

    @Nested
    @DisplayName("getAllCategories Tests")
    class GetAllCategoriesTests {

        @Test
        @DisplayName("Should return all categories")
        void getAllCategories_ReturnsAllCategories() {
            // Arrange
            Category category2 = Category.builder()
                    .id(2L)
                    .cateName("Clothing")
                    .status(true)
                    .build();
            List<Category> categories = Arrays.asList(category, category2);
            when(categoryRepository.findAll()).thenReturn(categories);

            // Act
            List<CategoryResponse> responses = categoryService.getAllCategories();

            // Assert
            assertNotNull(responses);
            assertEquals(2, responses.size());
            verify(categoryRepository, times(1)).findAll();
        }

        @Test
        @DisplayName("Should return empty list when no categories exist")
        void getAllCategories_WhenNoCategories_ReturnsEmptyList() {
            // Arrange
            when(categoryRepository.findAll()).thenReturn(Collections.emptyList());

            // Act
            List<CategoryResponse> responses = categoryService.getAllCategories();

            // Assert
            assertNotNull(responses);
            assertTrue(responses.isEmpty());
        }
    }

    @Nested
    @DisplayName("getActiveCategories Tests")
    class GetActiveCategoriesTests {

        @Test
        @DisplayName("Should return only active categories")
        void getActiveCategories_ReturnsActiveCategoriesOnly() {
            // Arrange
            List<Category> activeCategories = List.of(category);
            when(categoryRepository.findByStatusTrue()).thenReturn(activeCategories);

            // Act
            List<CategoryResponse> responses = categoryService.getActiveCategories();

            // Assert
            assertNotNull(responses);
            assertEquals(1, responses.size());
            verify(categoryRepository, times(1)).findByStatusTrue();
        }
    }

    @Nested
    @DisplayName("getInactiveCategories Tests")
    class GetInactiveCategoriesTests {

        @Test
        @DisplayName("Should return only inactive categories")
        void getInactiveCategories_ReturnsInactiveCategoriesOnly() {
            // Arrange
            Category inactiveCategory = Category.builder()
                    .id(2L)
                    .cateName("Old Category")
                    .status(false)
                    .build();
            List<Category> inactiveCategories = List.of(inactiveCategory);
            when(categoryRepository.findByStatusFalse()).thenReturn(inactiveCategories);

            // Act
            List<CategoryResponse> responses = categoryService.getInactiveCategories();

            // Assert
            assertNotNull(responses);
            assertEquals(1, responses.size());
            verify(categoryRepository, times(1)).findByStatusFalse();
        }
    }

    @Nested
    @DisplayName("restoreCategory Tests")
    class RestoreCategoryTests {

        @Test
        @DisplayName("Should restore category by setting status to true")
        void restoreCategory_WhenCategoryExists_SetsStatusToTrue() {
            // Arrange
            Category inactiveCategory = Category.builder()
                    .id(1L)
                    .cateName("Electronics")
                    .status(false)
                    .build();
            when(categoryRepository.findById(1L)).thenReturn(Optional.of(inactiveCategory));
            when(categoryRepository.save(any(Category.class))).thenReturn(inactiveCategory);

            // Act
            CategoryResponse response = categoryService.restoreCategory(1L);

            // Assert
            assertNotNull(response);
            assertTrue(inactiveCategory.getStatus());
            verify(categoryRepository, times(1)).save(inactiveCategory);
        }

        @Test
        @DisplayName("Should return null when category not found for restore")
        void restoreCategory_WhenCategoryNotFound_ReturnsNull() {
            // Arrange
            when(categoryRepository.findById(anyLong())).thenReturn(Optional.empty());

            // Act
            CategoryResponse response = categoryService.restoreCategory(999L);

            // Assert
            assertNull(response);
            verify(categoryRepository, never()).save(any());
        }
    }

    @Nested
    @DisplayName("existsByName Tests")
    class ExistsByNameTests {

        @Test
        @DisplayName("Should return true when active category with name exists")
        void existsByName_WhenActiveCategoryExists_ReturnsTrue() {
            // Arrange
            when(categoryRepository.existsByCateNameAndStatusTrue("Electronics")).thenReturn(true);

            // Act
            boolean exists = categoryService.existsByName("Electronics");

            // Assert
            assertTrue(exists);
            verify(categoryRepository, times(1)).existsByCateNameAndStatusTrue("Electronics");
        }

        @Test
        @DisplayName("Should return false when no active category with name exists")
        void existsByName_WhenActiveCategoryNotExists_ReturnsFalse() {
            // Arrange
            when(categoryRepository.existsByCateNameAndStatusTrue("NonExistent")).thenReturn(false);

            // Act
            boolean exists = categoryService.existsByName("NonExistent");

            // Assert
            assertFalse(exists);
        }
    }
}

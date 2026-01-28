package com.product.productapi.service;

import com.product.productapi.dto.request.ProductRequest;
import com.product.productapi.dto.response.ProductResponse;
import com.product.productapi.entity.Category;
import com.product.productapi.entity.Product;
import com.product.productapi.exceptions.AppException;
import com.product.productapi.repository.CategoryRepository;
import com.product.productapi.repository.ProductRepository;
import com.product.productapi.service.impl.ProductServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyLong;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductServiceImplTest {

    @Mock
    private ProductRepository productRepository;

    @Mock
    private CategoryRepository categoryRepository;

    @Mock
    private CloudinaryService cloudinaryService;

    @InjectMocks
    private ProductServiceImpl productService;

    private Product product;
    private Category category;
    private ProductRequest productRequest;

    @BeforeEach
    void setUp() {
        category = Category.builder()
                .id(1L)
                .cateName("Electronics")
                .status(true)
                .build();

        product = Product.builder()
                .id(1L)
                .productName("Test Product")
                .price(100.0)
                .stockQuantity(10L)
                .imageUrl("http://test.com/image.jpg")
                .description("Test Description")
                .category(category)
                .deleted(false)
                .build();

        productRequest = new ProductRequest();
        productRequest.setProductName("Test Product");
        productRequest.setPrice(100.0);
        productRequest.setStockQuantity(10L);
        productRequest.setDescription("Test Description");
        productRequest.setCategoryId(1L);
    }

    @Nested
    @DisplayName("getProductDetail Tests")
    class GetProductDetailTests {

        @Test
        @DisplayName("Should return product when found")
        void getProductDetail_WhenProductExists_ReturnsProductResponse() {

            when(productRepository.findById(1L)).thenReturn(Optional.of(product));

            ProductResponse response = productService.getProductDetail(1L);

            assertNotNull(response);
            assertEquals(1L, response.getId());
            assertEquals("Test Product", response.getProductName());
            assertEquals(100.0, response.getPrice());
            verify(productRepository, times(1)).findById(1L);
        }

        @Test
        @DisplayName("Should return null when product not found")
        void getProductDetail_WhenProductNotFound_ReturnsNull() {

            when(productRepository.findById(anyLong())).thenReturn(Optional.empty());

            ProductResponse response = productService.getProductDetail(999L);

            assertNull(response);
            verify(productRepository, times(1)).findById(999L);
        }
    }

    @Nested
    @DisplayName("searchProducts Tests")
    class SearchProductsTests {

        @Test
        @DisplayName("Should return matching products")
        void searchProducts_WhenProductsFound_ReturnsProductList() {
            // Arrange
            List<Product> products = List.of(product);
            when(productRepository.findByProductNameContainingIgnoreCase("Test")).thenReturn(products);

            List<ProductResponse> responses = productService.searchProducts("Test");

            assertNotNull(responses);
            assertEquals(1, responses.size());
            assertEquals("Test Product", responses.get(0).getProductName());
            verify(productRepository, times(1)).findByProductNameContainingIgnoreCase("Test");
        }

        @Test
        @DisplayName("Should return empty list when no products found")
        void searchProducts_WhenNoProductsFound_ReturnsEmptyList() {

            when(productRepository.findByProductNameContainingIgnoreCase("NonExistent"))
                    .thenReturn(Collections.emptyList());

            List<ProductResponse> responses = productService.searchProducts("NonExistent");

            assertNotNull(responses);
            assertTrue(responses.isEmpty());
        }
    }

    @Nested
    @DisplayName("getAllProducts Tests")
    class GetAllProductsTests {

        @Test
        @DisplayName("Should return all non-deleted products")
        void getAllProducts_ReturnsAllNonDeletedProducts() {

            Product product2 = Product.builder()
                    .id(2L)
                    .productName("Product 2")
                    .price(200.0)
                    .stockQuantity(20L)
                    .category(category)
                    .deleted(false)
                    .build();
            List<Product> products = Arrays.asList(product, product2);
            when(productRepository.findByDeletedFalse()).thenReturn(products);

            List<ProductResponse> responses = productService.getAllProducts();

            assertNotNull(responses);
            assertEquals(2, responses.size());
            verify(productRepository, times(1)).findByDeletedFalse();
        }

        @Test
        @DisplayName("Should return empty list when no products exist")
        void getAllProducts_WhenNoProducts_ReturnsEmptyList() {

            when(productRepository.findByDeletedFalse()).thenReturn(Collections.emptyList());

            List<ProductResponse> responses = productService.getAllProducts();

            assertNotNull(responses);
            assertTrue(responses.isEmpty());
        }
    }

    @Nested
    @DisplayName("createProduct Tests")
    class CreateProductTests {

        @Test
        @DisplayName("Should create product with image")
        void createProduct_WithImage_CreatesProductSuccessfully() throws IOException {

            MultipartFile mockImage = mock(MultipartFile.class);
            when(mockImage.isEmpty()).thenReturn(false);
            when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));
            when(cloudinaryService.uploadImage(mockImage)).thenReturn("http://cloudinary.com/image.jpg");
            when(productRepository.save(any(Product.class))).thenReturn(product);

            ProductResponse response = productService.createProduct(productRequest, mockImage);

            assertNotNull(response);
            assertEquals("Test Product", response.getProductName());
            verify(cloudinaryService, times(1)).uploadImage(mockImage);
            verify(productRepository, times(1)).save(any(Product.class));
        }

        @Test
        @DisplayName("Should create product without image")
        void createProduct_WithoutImage_CreatesProductSuccessfully() throws IOException {

            when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));
            when(productRepository.save(any(Product.class))).thenReturn(product);

            ProductResponse response = productService.createProduct(productRequest, null);

            assertNotNull(response);
            verify(cloudinaryService, never()).uploadImage(any());
            verify(productRepository, times(1)).save(any(Product.class));
        }

        @Test
        @DisplayName("Should throw exception when category not found")
        void createProduct_WhenCategoryNotFound_ThrowsAppException() {

            when(categoryRepository.findById(anyLong())).thenReturn(Optional.empty());

            AppException exception = assertThrows(AppException.class,
                    () -> productService.createProduct(productRequest, null));

            assertEquals(HttpStatus.NOT_FOUND, exception.getStatus());
            assertEquals("Category not found", exception.getMessage());
        }
    }

    @Nested
    @DisplayName("updateProduct Tests")
    class UpdateProductTests {

        @Test
        @DisplayName("Should update product with new image")
        void updateProduct_WithNewImage_UpdatesProductSuccessfully() throws IOException {

            MultipartFile mockImage = mock(MultipartFile.class);
            when(mockImage.isEmpty()).thenReturn(false);
            when(productRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(product));
            when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));
            when(cloudinaryService.uploadImage(mockImage)).thenReturn("http://cloudinary.com/new-image.jpg");
            when(productRepository.save(any(Product.class))).thenReturn(product);

            ProductResponse response = productService.updateProduct(1L, productRequest, mockImage);

            assertNotNull(response);
            verify(cloudinaryService, times(1)).uploadImage(mockImage);
            verify(productRepository, times(1)).save(any(Product.class));
        }

        @Test
        @DisplayName("Should update product without changing image")
        void updateProduct_WithoutNewImage_UpdatesProductSuccessfully() throws IOException {

            when(productRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(product));
            when(categoryRepository.findById(1L)).thenReturn(Optional.of(category));
            when(productRepository.save(any(Product.class))).thenReturn(product);

            ProductResponse response = productService.updateProduct(1L, productRequest, null);

            assertNotNull(response);
            verify(cloudinaryService, never()).uploadImage(any());
        }

        @Test
        @DisplayName("Should throw exception when product not found")
        void updateProduct_WhenProductNotFound_ThrowsAppException() {

            when(productRepository.findByIdAndDeletedFalse(anyLong())).thenReturn(Optional.empty());

            AppException exception = assertThrows(AppException.class,
                    () -> productService.updateProduct(999L, productRequest, null));

            assertEquals(HttpStatus.NOT_FOUND, exception.getStatus());
            assertEquals("Product not found", exception.getMessage());
        }

        @Test
        @DisplayName("Should throw exception when category not found during update")
        void updateProduct_WhenCategoryNotFound_ThrowsAppException() {

            when(productRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(product));
            when(categoryRepository.findById(anyLong())).thenReturn(Optional.empty());

            AppException exception = assertThrows(AppException.class,
                    () -> productService.updateProduct(1L, productRequest, null));

            assertEquals(HttpStatus.NOT_FOUND, exception.getStatus());
            assertEquals("Category not found", exception.getMessage());
        }
    }

    @Nested
    @DisplayName("deleteProduct Tests")
    class DeleteProductTests {

        @Test
        @DisplayName("Should soft delete product")
        void deleteProduct_WhenProductExists_SoftDeletesProduct() {

            when(productRepository.findByIdAndDeletedFalse(1L)).thenReturn(Optional.of(product));
            when(productRepository.save(any(Product.class))).thenReturn(product);

            productService.deleteProduct(1L);

            assertTrue(product.getDeleted());
            verify(productRepository, times(1)).save(product);
        }

        @Test
        @DisplayName("Should throw exception when product not found")
        void deleteProduct_WhenProductNotFound_ThrowsAppException() {

            when(productRepository.findByIdAndDeletedFalse(anyLong())).thenReturn(Optional.empty());

            AppException exception = assertThrows(AppException.class,
                    () -> productService.deleteProduct(999L));

            assertEquals(HttpStatus.NOT_FOUND, exception.getStatus());
            assertEquals("Product not found", exception.getMessage());
        }
    }
}

package com.product.productapi.service.impl;

import com.product.productapi.dto.request.ProductRequest;
import com.product.productapi.dto.response.ProductResponse;
import com.product.productapi.entity.Category;
import com.product.productapi.entity.Product;
import com.product.productapi.exceptions.AppException;
import com.product.productapi.repository.CategoryRepository;
import com.product.productapi.repository.ProductRepository;
import com.product.productapi.service.CloudinaryService;
import com.product.productapi.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final CloudinaryService cloudinaryService;


    @Override
    public ProductResponse getProductDetail(Long id) {
        return productRepository.findById(id)
                .map(ProductResponse::fromEntity)
                .orElse(null);
    }

    @Override
    public List<ProductResponse> searchProducts(String name) {
        return productRepository.findByProductNameContainingIgnoreCase(name)
                .stream()
                .map(ProductResponse::fromEntity)
                .toList();
    }



    @Override
    public List<ProductResponse> getAllProducts() {
        return productRepository.findByDeletedFalse()
                .stream()
                .map(ProductResponse::fromEntity)
                .toList();
    }

//    @Override
//    public ProductResponse getProductById(Long id) {
//        Product product = productRepository.findByIdAndDeletedFalse(id)
//                .orElseThrow(() ->
//                        new AppException(HttpStatus.NOT_FOUND, "Product not found")
//                );
//
//        return ProductResponse.fromEntity(product);
//    }

    @Override
    public ProductResponse createProduct(ProductRequest request, MultipartFile image) throws IOException {

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Category not found"));

        String imageUrl = null;
        if (image != null && !image.isEmpty()) {
            imageUrl = cloudinaryService.uploadImage(image);
        }

        Product product = Product.builder()
                .productName(request.getProductName())
                .price(request.getPrice())
                .stockQuantity(request.getStockQuantity())
                .imageUrl(imageUrl)
                .description(request.getDescription())
                .category(category)
                .deleted(false)
                .build();

        return ProductResponse.fromEntity(productRepository.save(product));
    }


    @Override
    public ProductResponse updateProduct(Long id, ProductRequest request, MultipartFile image) throws IOException {

        Product existing = productRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Product not found"));

        existing.setProductName(request.getProductName());
        existing.setPrice(request.getPrice());
        existing.setStockQuantity(request.getStockQuantity());
        existing.setDescription(request.getDescription());

        if (image != null && !image.isEmpty()) {
            String imageUrl = cloudinaryService.uploadImage(image);
            existing.setImageUrl(imageUrl);
        }

        if (request.getCategoryId() != null) {
            Category category = categoryRepository.findById(request.getCategoryId())
                    .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Category not found"));
            existing.setCategory(category);
        }

        return ProductResponse.fromEntity(productRepository.save(existing));
    }


    @PreAuthorize("hasRole('ADMIN')")
    @Override
    public void deleteProduct(Long id) {
        Product product = productRepository.findByIdAndDeletedFalse(id)
                .orElseThrow(() ->
                        new AppException(HttpStatus.NOT_FOUND, "Product not found")
                );

        product.setDeleted(true);
        productRepository.save(product);
    }

    @Override
    public ProductResponse getProductByCategory(String categoryName) {
        Category category = categoryRepository.findByCateName(categoryName);
        if (category != null && category.getIsDeleted() == false) {
            List<Product> products = productRepository.findProductByCategory_CateName(categoryName);
            List<Product> activeProducts = products.stream()
                    .filter(product -> product.getDeleted()!= true)
                    .toList();
            if (!products.isEmpty()) {
                return ProductResponse.fromEntity(activeProducts.get(0));
            }
        }else{
            throw new AppException(HttpStatus.NOT_FOUND, "Category not found");
        }
        return null;
    }
}

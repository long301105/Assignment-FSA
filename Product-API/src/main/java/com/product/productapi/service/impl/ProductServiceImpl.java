package com.product.productapi.service.impl;

import com.product.productapi.dto.request.ProductRequest;
import com.product.productapi.dto.request.UpdateProductRequest;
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
            Product product = productRepository.findByIdAndStatusTrue(id)
                    .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Không tìm thấy sản phẩm"));
            return ProductResponse.fromEntity(product);
        }

    @Override
    public List<ProductResponse> searchProducts(String name) {
        return productRepository
                .findByProductNameContainingIgnoreCaseAndStatusTrue(name)
                .stream()
                .map(ProductResponse::fromEntity)
                .toList();
    }

    @Override
    public List<ProductResponse> getAllProducts() {
        return productRepository.findByStatusTrue()
                .stream()
                .map(ProductResponse::fromEntity)
                .toList();
    }

    @Override
    public ProductResponse createProduct(ProductRequest request, MultipartFile image) throws IOException {

        Category category = categoryRepository.findById(request.getCategoryId())
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Không tìm thấy danh mục!"));

        if(Boolean.TRUE.equals(category.getIsDeleted())) {
            throw new AppException(HttpStatus.BAD_REQUEST, "Danh mục đã bị xoá!");
        }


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
                .status(true)
                .build();

        return ProductResponse.fromEntity(productRepository.save(product));
    }


    @Override
    public ProductResponse updateProduct(Long id, UpdateProductRequest request, MultipartFile image) throws IOException {

        Product existing = productRepository.findByIdAndStatusTrue(id)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Không tìm thấy sản phẩm cần cập nhật"));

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
                    .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Không tìm thấy danh mục"));
            existing.setCategory(category);
        }

        return ProductResponse.fromEntity(productRepository.save(existing));
    }

    @PreAuthorize("hasRole('ADMIN')")
    @Override
    public void deleteProduct(Long id) {
        Product product = productRepository.findByIdAndStatusTrue(id)
                .orElseThrow(() -> new AppException(HttpStatus.NOT_FOUND, "Không tìm thấy sản phẩm cần xoá"));

        product.setStatus(false);
        productRepository.save(product);
    }




    @Override
    public List<ProductResponse> SearchProductByCategory(String categoryName) {
        Category category = categoryRepository.findByCateName(categoryName);
        if (category != null && category.getIsDeleted() == false) {
            List<Product> products = productRepository.findProductByCategory_CateName(categoryName);
            List<Product> activeProducts = products.stream()
                    .filter(product -> product.getStatus() != false)
                    .toList();
            if (!products.isEmpty()) {
                return activeProducts.stream()
                        .map(ProductResponse::fromEntity)
                        .toList();
            }
        }else{
            throw new AppException(HttpStatus.NOT_FOUND, "Không tìm thấy danh mục");
        }
        return null;
    }
}

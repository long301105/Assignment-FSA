package com.product.productapi.dto.response;

import com.product.productapi.entity.Category;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class CategoryResponse {
    private Long id;
    private String name;
    private Boolean isDeleted;
    private List<ProductResponse> products;

    public static CategoryResponse fromEntity(Category category) {
        return CategoryResponse.builder()
                .id(category.getId())
                .name(category.getCateName())
                .isDeleted(category.getIsDeleted())
                .build();
    }
}

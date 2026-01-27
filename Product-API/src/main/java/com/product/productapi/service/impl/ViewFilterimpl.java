package com.product.productapi.service.impl;

import com.product.productapi.dto.response.ViewFilterResponse;
import com.product.productapi.entity.Product;
import com.product.productapi.repository.ProductRepository;
import com.product.productapi.service.ViewFilterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

import static java.util.stream.Collectors.toList;

@Service
public class ViewFilterimpl implements ViewFilterService {
    @Autowired
    ProductRepository productRepo;

    @Override
    public List<ViewFilterResponse> filter(String cateName) {
        return productRepo.findByCategory_CateName(cateName).stream()
                .map(ViewFilterResponse::fromEntity)
                .toList();

    }

    @Override
    public List<ViewFilterResponse> viewAll() {
        return productRepo.findAllBy().stream()
                .map(ViewFilterResponse::fromEntity)
                .toList();
    }

}


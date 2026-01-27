package com.product.productapi.service;

import com.product.productapi.dto.response.ViewFilterResponse;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public interface ViewFilterService {
    List<ViewFilterResponse> filter(String cateName);
    List<ViewFilterResponse>  viewAll();
}

package com.product.productapi.controllers;


import com.product.productapi.dto.response.ViewFilterResponse;
import com.product.productapi.service.ViewFilterService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("api/v1")
public class ProductController {
    @Autowired
    private ViewFilterService sfService;

    @GetMapping("/view")
    public ResponseEntity<List<ViewFilterResponse>> viewAll() {
        List<ViewFilterResponse> response = sfService.viewAll();
        if (response == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(response);
    }
    @GetMapping("/view/{cate_name}")
    public ResponseEntity<List<ViewFilterResponse>> filter(@PathVariable String cate_name) {
        List<ViewFilterResponse> response = sfService.filter(cate_name);
        if (response == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(response);
    }
}

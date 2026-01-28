package com.product.productapi.service;

import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.UUID;

public interface CloudinaryService {
    String uploadImage(MultipartFile file) throws IOException;
}

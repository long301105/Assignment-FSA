package com.product.productapi.service.impl;

import com.cloudinary.Cloudinary;

import com.product.productapi.exceptions.AppException;
import com.product.productapi.service.CloudinaryService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;


import java.io.IOException;
import java.util.Map;


@Service
@RequiredArgsConstructor
public class CloudinaryServiceImpl implements CloudinaryService {

    private final Cloudinary cloudinary;

    public String uploadImage (MultipartFile file) {
        try {
            Map uploadResult = cloudinary.uploader().upload(
                    file.getBytes(),
                    Map.of("folder", "product-app/products",
                            "resource_type", "image")
            );
            return uploadResult.get("secure_url").toString();
        }catch (Exception e){
            throw new AppException(
                    HttpStatus.INTERNAL_SERVER_ERROR,"Upload file thất bại"
            );
        }
    }


}
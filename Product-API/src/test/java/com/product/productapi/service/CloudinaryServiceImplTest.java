package com.product.productapi.service;

import com.cloudinary.Cloudinary;
import com.cloudinary.Uploader;
import com.cloudinary.Url;
import com.product.productapi.service.impl.CloudinaryServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.web.multipart.MultipartFile;

import java.io.ByteArrayInputStream;
import java.io.File;
import java.io.IOException;
import java.util.HashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyMap;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CloudinaryServiceImplTest {

    @Mock
    private Cloudinary cloudinary;

    @Mock
    private Uploader uploader;

    @Mock
    private Url url;

    @InjectMocks
    private CloudinaryServiceImpl cloudinaryService;

    @BeforeEach
    void setUp() {
        // Setup is done in individual tests as needed
    }

    @Nested
    @DisplayName("uploadImage Tests")
    class UploadImageTests {

        @Test
        @DisplayName("Should upload image and return URL")
        void uploadImage_WithValidFile_ReturnsImageUrl() throws IOException {
            // Arrange
            MultipartFile mockFile = mock(MultipartFile.class);
            when(mockFile.getOriginalFilename()).thenReturn("test-image.jpg");
            when(mockFile.getInputStream()).thenReturn(new ByteArrayInputStream("test content".getBytes()));

            Map<String, Object> uploadResult = new HashMap<>();
            uploadResult.put("secure_url", "https://cloudinary.com/test-image.jpg");

            when(cloudinary.uploader()).thenReturn(uploader);
            when(uploader.upload(any(File.class), anyMap())).thenReturn(uploadResult);
            when(cloudinary.url()).thenReturn(url);
            when(url.generate(anyString())).thenReturn("https://cloudinary.com/generated-url.jpg");

            // Act
            String result = cloudinaryService.uploadImage(mockFile);

            // Assert
            assertNotNull(result);
            assertEquals("https://cloudinary.com/generated-url.jpg", result);
            verify(cloudinary, times(1)).uploader();
            verify(uploader, times(1)).upload(any(File.class), anyMap());
        }

        @Test
        @DisplayName("Should throw IOException when upload fails")
        void uploadImage_WhenUploadFails_ThrowsIOException() throws IOException {
            // Arrange
            MultipartFile mockFile = mock(MultipartFile.class);
            when(mockFile.getOriginalFilename()).thenReturn("test-image.jpg");
            when(mockFile.getInputStream()).thenReturn(new ByteArrayInputStream("test content".getBytes()));

            when(cloudinary.uploader()).thenReturn(uploader);
            when(uploader.upload(any(File.class), anyMap())).thenThrow(new IOException("Upload failed"));

            // Act & Assert
            assertThrows(IOException.class, () -> cloudinaryService.uploadImage(mockFile));
        }
    }

    @Nested
    @DisplayName("Helper Methods Tests")
    class HelperMethodsTests {

        @Test
        @DisplayName("Should generate public value with UUID prefix")
        void generatePublicValue_ReturnsValueWithUUIDPrefix() {
            // Act
            String publicValue = cloudinaryService.generatePublicValue("test-image.jpg");

            // Assert
            assertNotNull(publicValue);
            assertTrue(publicValue.contains("_"));
            assertTrue(publicValue.contains("test-image"));
        }

        @Test
        @DisplayName("Should extract filename and extension correctly")
        void getFileName_ReturnsFilenameAndExtension() {
            // Act
            String[] result = cloudinaryService.getFileName("test-image.jpg");

            // Assert
            assertNotNull(result);
            assertEquals(2, result.length);
            assertEquals("test-image", result[0]);
            assertEquals("jpg", result[1]);
        }

        @Test
        @DisplayName("Should handle filename without extension")
        void getFileName_WithoutExtension_ReturnsFilenameOnly() {
            // Act
            String[] result = cloudinaryService.getFileName("testimage");

            // Assert
            assertNotNull(result);
            assertEquals(1, result.length);
            assertEquals("testimage", result[0]);
        }

        @Test
        @DisplayName("Should handle filename with multiple dots")
        void getFileName_WithMultipleDots_SplitsCorrectly() {
            // Act
            String[] result = cloudinaryService.getFileName("test.image.file.jpg");

            // Assert
            assertNotNull(result);
            assertEquals(4, result.length);
            assertEquals("test", result[0]);
            assertEquals("jpg", result[3]);
        }
    }
}

package com.product.productapi.service;

import com.product.productapi.configuration.JwtService;
import com.product.productapi.dto.request.LoginRequest;
import com.product.productapi.dto.request.RegisterRequest;
import com.product.productapi.dto.response.LoginResponse;
import com.product.productapi.dto.response.RegisterResponse;
import com.product.productapi.entity.User;
import com.product.productapi.enums.UserRole;
import com.product.productapi.exceptions.AppException;
import com.product.productapi.repository.UserRepository;
import com.product.productapi.service.impl.AuthServiceImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Nested;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDate;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceImplTest {

    @Mock
    private UserRepository userRepo;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    @InjectMocks
    private AuthServiceImpl authService;

    private User user;
    private LoginRequest loginRequest;
    private RegisterRequest registerRequest;

    @BeforeEach
    void setUp() {
        user = User.builder()
                .id(1L)
                .username("testuser")
                .password("encodedPassword")
                .fullname("Test User")
                .role(UserRole.USER)
                .birthday(LocalDate.of(2000, 1, 15))
                .build();

        loginRequest = new LoginRequest("testuser", "password123");

        registerRequest = new RegisterRequest(
                "newuser",
                "Password@123",
                "New User",
                "2000-01-15"
        );
    }

    @Nested
    @DisplayName("login Tests")
    class LoginTests {

        @Test
        @DisplayName("Should login successfully with valid credentials")
        void login_WithValidCredentials_ReturnsLoginResponse() {
            // Arrange
            when(userRepo.findByUsername("testuser")).thenReturn(Optional.of(user));
            when(passwordEncoder.matches("password123", "encodedPassword")).thenReturn(true);
            when(jwtService.generateToken(user)).thenReturn("jwt-token-123");

            // Act
            LoginResponse response = authService.login(loginRequest);

            // Assert
            assertNotNull(response);
            assertEquals("testuser", response.getUsername());
            assertEquals("jwt-token-123", response.getToken());
            assertEquals(UserRole.USER, response.getRole());
            verify(userRepo, times(1)).findByUsername("testuser");
            verify(passwordEncoder, times(1)).matches("password123", "encodedPassword");
            verify(jwtService, times(1)).generateToken(user);
        }

        @Test
        @DisplayName("Should throw exception when username not found")
        void login_WhenUsernameNotFound_ThrowsAppException() {
            // Arrange
            when(userRepo.findByUsername(anyString())).thenReturn(Optional.empty());

            // Act & Assert
            AppException exception = assertThrows(AppException.class,
                    () -> authService.login(loginRequest));

            assertEquals(HttpStatus.NOT_FOUND, exception.getStatus());
            assertEquals("Tên đăng nhập không tồn tại", exception.getMessage());
            verify(passwordEncoder, never()).matches(anyString(), anyString());
        }

        @Test
        @DisplayName("Should throw exception when password is incorrect")
        void login_WhenPasswordIncorrect_ThrowsAppException() {
            // Arrange
            when(userRepo.findByUsername("testuser")).thenReturn(Optional.of(user));
            when(passwordEncoder.matches("password123", "encodedPassword")).thenReturn(false);

            // Act & Assert
            AppException exception = assertThrows(AppException.class,
                    () -> authService.login(loginRequest));

            assertEquals(HttpStatus.UNAUTHORIZED, exception.getStatus());
            assertEquals("Tên đăng nhập hoặc mật khẩu sai", exception.getMessage());
            verify(jwtService, never()).generateToken(any());
        }
    }

    @Nested
    @DisplayName("register Tests")
    class RegisterTests {

        @Test
        @DisplayName("Should register successfully with valid data")
        void register_WithValidData_ReturnsRegisterResponse() {
            // Arrange
            User savedUser = User.builder()
                    .id(2L)
                    .username("newuser")
                    .password("encodedPassword")
                    .fullname("New User")
                    .role(UserRole.USER)
                    .birthday(LocalDate.of(2000, 1, 15))
                    .build();

            when(userRepo.existsByUsername("newuser")).thenReturn(false);
            when(passwordEncoder.encode("Password@123")).thenReturn("encodedPassword");
            when(userRepo.save(any(User.class))).thenReturn(savedUser);

            // Act
            RegisterResponse response = authService.register(registerRequest);

            // Assert
            assertNotNull(response);
            assertEquals("newuser", response.getUsername());
            assertEquals("New User", response.getFullname());
            verify(userRepo, times(1)).existsByUsername("newuser");
            verify(passwordEncoder, times(1)).encode("Password@123");
            verify(userRepo, times(1)).save(any(User.class));
        }

        @Test
        @DisplayName("Should throw exception when username already exists")
        void register_WhenUsernameExists_ThrowsAppException() {
            // Arrange
            when(userRepo.existsByUsername("newuser")).thenReturn(true);

            // Act & Assert
            AppException exception = assertThrows(AppException.class,
                    () -> authService.register(registerRequest));

            assertEquals(HttpStatus.BAD_REQUEST, exception.getStatus());
            assertEquals("Tên đăng nhập đã tồn tại", exception.getMessage());
            verify(userRepo, never()).save(any());
        }

        @Test
        @DisplayName("Should assign USER role to new registrations")
        void register_AssignsUserRole() {
            // Arrange
            User savedUser = User.builder()
                    .id(2L)
                    .username("newuser")
                    .password("encodedPassword")
                    .fullname("New User")
                    .role(UserRole.USER)
                    .birthday(LocalDate.of(2000, 1, 15))
                    .build();

            when(userRepo.existsByUsername("newuser")).thenReturn(false);
            when(passwordEncoder.encode(anyString())).thenReturn("encodedPassword");
            when(userRepo.save(any(User.class))).thenAnswer(invocation -> {
                User userArg = invocation.getArgument(0);
                assertEquals(UserRole.USER, userArg.getRole());
                return savedUser;
            });

            // Act
            authService.register(registerRequest);

            // Assert
            verify(userRepo, times(1)).save(any(User.class));
        }

        @Test
        @DisplayName("Should encode password before saving")
        void register_EncodesPassword() {
            // Arrange
            User savedUser = User.builder()
                    .id(2L)
                    .username("newuser")
                    .password("encodedPassword")
                    .fullname("New User")
                    .role(UserRole.USER)
                    .birthday(LocalDate.of(2000, 1, 15))
                    .build();

            when(userRepo.existsByUsername("newuser")).thenReturn(false);
            when(passwordEncoder.encode("Password@123")).thenReturn("encodedPassword");
            when(userRepo.save(any(User.class))).thenReturn(savedUser);

            // Act
            authService.register(registerRequest);

            // Assert
            verify(passwordEncoder, times(1)).encode("Password@123");
        }

        @Test
        @DisplayName("Should parse birthdate correctly")
        void register_ParsesBirthdateCorrectly() {
            // Arrange
            User savedUser = User.builder()
                    .id(2L)
                    .username("newuser")
                    .password("encodedPassword")
                    .fullname("New User")
                    .role(UserRole.USER)
                    .birthday(LocalDate.of(2000, 1, 15))
                    .build();

            when(userRepo.existsByUsername("newuser")).thenReturn(false);
            when(passwordEncoder.encode(anyString())).thenReturn("encodedPassword");
            when(userRepo.save(any(User.class))).thenAnswer(invocation -> {
                User userArg = invocation.getArgument(0);
                assertEquals(LocalDate.of(2000, 1, 15), userArg.getBirthday());
                return savedUser;
            });

            // Act
            authService.register(registerRequest);

            // Assert
            verify(userRepo, times(1)).save(any(User.class));
        }
    }
}

package com.product.productapi.dto.response;

import com.product.productapi.enums.UserRole;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.stereotype.Component;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LoginResponse {
 private String username;
 private String token;
 private UserRole  role;

}

package com.product.productapi.dto.response;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class UserResponse {
    private String username;
    private String fullname;
    private String birthdate;
    private String phone;
}

package com.product.productapi.exceptions;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor(staticName = "of")
public class ApiError {

    private int status;
    private String message;
    private Object errors;

}

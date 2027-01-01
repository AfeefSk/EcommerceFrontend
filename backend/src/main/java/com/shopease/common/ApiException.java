package com.shopease.common;

import org.springframework.http.HttpStatus;

/**
 * Throw this from any service. The frontend shows the message to the user, so write it for them.
 * Example: throw new ApiException(HttpStatus.NOT_FOUND, "Product not found.");
 */
public class ApiException extends RuntimeException {

    private final HttpStatus status;

    public ApiException(HttpStatus status, String message) {
        super(message);
        this.status = status;
    }

    public HttpStatus getStatus() {
        return status;
    }
}

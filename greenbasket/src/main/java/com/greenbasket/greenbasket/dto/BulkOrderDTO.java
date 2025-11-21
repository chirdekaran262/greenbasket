package com.greenbasket.greenbasket.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BulkOrderDTO {

    @NotBlank(message = "Full name is required")
    private String fullName;

    @NotBlank(message = "Business type is required")
    private String businessType;

    @NotBlank(message = "Vegetables selection is required")
    private String vegetables;

    @NotBlank(message = "Quantity is required")
    private String quantity;

    @NotBlank(message = "Delivery area is required")
    private String deliveryArea;

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "^[0-9]{10}$", message = "Phone number must be 10 digits")
    private String phoneNumber;

    private String notes;
}


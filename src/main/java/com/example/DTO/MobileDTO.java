package com.example.DTO;


import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class MobileDTO {
    private Long id;
    private String brand;
    private String model;
    private double price;
    private int stock;
}

package com.abir.easybuy.product.dto;

import java.math.BigDecimal;
import java.util.List;

import com.abir.easybuy.product.entity.ProductCategory;
import com.abir.easybuy.product.enums.ProductStatus;

import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import lombok.Data;

@Data
public class ProductResponse {
	private long id;
	private String name;
	private String description;
	private BigDecimal price;
	private BigDecimal finalPrice;   // calculated based on discount
	private boolean isAvailable;
	private List<String> categoryPath;

	private String brand;
	private String sku;

	private List<String> images;

	private double rating;
	private int ratingCount;

	private BigDecimal discountPercentage;

	private int minOrderQuantity;
	private int maxOrderQuantity;

	@Enumerated(EnumType.STRING)
	private ProductStatus status; 
}

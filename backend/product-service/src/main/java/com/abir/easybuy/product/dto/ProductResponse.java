package com.abir.easybuy.product.dto;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

import com.abir.easybuy.product.enums.ProductStatus;


import lombok.Data;

@Data
public class ProductResponse {
	private String id;
	private String name;
	private String description;
	private BigDecimal price;
	private BigDecimal finalPrice;   // calculated based on discount
	private boolean isAvailable;
	private List<String> categoryPath;
	private String brand;
	private String sku;
	private List<String> images;
	private BigDecimal discountPercentage;
	private Map<String, Object> attributes;
	private double rating;
	private int ratingCount;

	private int lowStockQuantity;
	private int minOrderQuantity;
	private int maxOrderQuantity;
	private ProductStatus status; 
}

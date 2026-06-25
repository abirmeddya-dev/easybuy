package com.abir.easybuy.product.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.Id;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.mongodb.core.mapping.Document;
import com.abir.easybuy.product.enums.ProductStatus;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document(collection = "products")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Product {
	
	@Id
	private String id;
	private String productName;
	private String productDescription;
	private String sku;
	private String brand;
	private List<String> categoryPath;
		
	private BigDecimal productPrice;
	private BigDecimal discountPercentage;
	
	private int stockQuantity;
	private int minOrderQuantity;
	private int maxOrderQuantity;
	
	private List<String> productImage;
	
	private Map<String, Object> attributes;
	
	private double rating;
	private int ratingCount;
	
	private ProductStatus status;
	
	@CreatedDate
	private LocalDateTime createdAt;
	
	@LastModifiedDate
	private LocalDateTime updatedAt;
	
}

package com.abir.easybuy.product.entity;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import com.abir.easybuy.product.enums.ProductStatus;

import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data
public class Product {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long productId;
	
	private String productName;
	private String productDescription;
	private BigDecimal productPrice;
	private int stockQuantity;
	private long categoryId;
	
	@Enumerated(EnumType.STRING)
	private ProductStatus status;
	
	@CreationTimestamp
	private LocalDateTime createdAt;
	
	@UpdateTimestamp
	private LocalDateTime updatedAt;
	
	private String sku;
	private String brand;
	
	@ElementCollection
	private List<String> productImage;
	
	private BigDecimal discountPercentage;
	private double rating;
	private int ratingCount;
	private int minOrderQuantity;
	private int maxOrderQuantity;
	
}

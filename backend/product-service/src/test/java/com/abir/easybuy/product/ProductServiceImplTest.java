package com.abir.easybuy.product;

import static org.mockito.Mockito.when;

import java.math.BigDecimal;
import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import com.abir.easybuy.product.dao.ProductDao;
import com.abir.easybuy.product.dto.ProductResponse;
import com.abir.easybuy.product.entity.Product;
import com.abir.easybuy.product.enums.ProductStatus;
import com.abir.easybuy.product.service.ProductServiceImpl;

@ExtendWith(MockitoExtension.class)
@DisplayName("ProductServiceImpl Unit Tests")
public class ProductServiceImplTest {
	
	@Mock
	private ProductDao productDao;
	
	@InjectMocks
	private ProductServiceImpl productService;
	
	@Test
	void testRetriveProduct_success() {
		Product mockProduct = new Product();
		mockProduct.setId("PROD_001");
		mockProduct.setProductName("Samsung Galaxy S21");
		mockProduct.setProductDescription("Latest smartphone with advanced features");
		mockProduct.setSku("SKU123456");
		mockProduct.setBrand("Samsung");
		mockProduct.setCategoryPath(Arrays.asList("Electronics", "Mobile", "Smartphones"));
		mockProduct.setProductPrice(new BigDecimal("799.99"));
		mockProduct.setDiscountPercentage(new BigDecimal("10")); // 10% discount
		mockProduct.setStockQuantity(50);
		mockProduct.setStatus(ProductStatus.AVAILABLE);
		mockProduct.setMinOrderQuantity(1);
		mockProduct.setMaxOrderQuantity(5);
		mockProduct.setProductImage(Arrays.asList("image1.jpg", "image2.jpg"));
		mockProduct.setRating(4.5);
		mockProduct.setRatingCount(1250);
		
		// Map for dynamic attributes
		Map<String, Object> attributes = new HashMap<>();
		attributes.put("color", "Black");
		attributes.put("memory", "128GB");
		attributes.put("warranty", "2 years");
		mockProduct.setAttributes(attributes);
		
		when(productDao.findById("PROD_001")).thenReturn(Optional.of(mockProduct));
		
		ProductResponse response = productService.retrieveProduct("PROD_001");
	}
}

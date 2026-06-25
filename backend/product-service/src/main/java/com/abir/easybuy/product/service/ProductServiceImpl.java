package com.abir.easybuy.product.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.abir.easybuy.product.dao.ProductDao;
import com.abir.easybuy.product.dto.ProductResponse;
import com.abir.easybuy.product.entity.Product;
import com.abir.easybuy.product.enums.ProductStatus;

@Service
public class ProductServiceImpl implements ProductService {
	
	private static final Logger log = LoggerFactory.getLogger(ProductServiceImpl.class);
	private static final int LOW_STOCK_THRESHOLD = 5;
	
	@Autowired
	ProductDao productdao;

	
	@Override
	public ProductResponse retrieveProduct(String id) {
		
		try {
			Product product = productdao.findById(id)
					.orElseThrow(() -> new RuntimeException("No product found"));
			
			ProductResponse productResponse = new ProductResponse(); 
			productResponse.setId(product.getId());
			productResponse.setName(product.getProductName());
			productResponse.setDescription(product.getProductDescription());
			productResponse.setSku(product.getSku());
			productResponse.setBrand(product.getBrand());
			productResponse.setCategoryPath(product.getCategoryPath());			

			BigDecimal price = product.getProductPrice();
			BigDecimal discount = product.getDiscountPercentage();
			
			productResponse.setPrice(price);
			BigDecimal finalPrice = price.subtract(price.multiply(discount).divide(BigDecimal.valueOf(100),2,RoundingMode.HALF_UP));
			productResponse.setFinalPrice(finalPrice);
			productResponse.setDiscountPercentage(discount);
			
			int stock = product.getStockQuantity();
			productResponse.setAvailable(stock > 0 && product.getStatus() == ProductStatus.AVAILABLE);
			if (stock > 0 && stock <= LOW_STOCK_THRESHOLD) {
				productResponse.setLowStockQuantity(stock);
			}
			productResponse.setMinOrderQuantity(product.getMinOrderQuantity());
			productResponse.setMaxOrderQuantity(product.getMaxOrderQuantity());		
			productResponse.setImages(product.getProductImage());
			productResponse.setAttributes(product.getAttributes());
			productResponse.setRating(product.getRating());
			productResponse.setRatingCount(product.getRatingCount());
			return productResponse;
			
		} catch (Exception e) {
			log.error("Error fetching product for {}", id, e);
			throw new RuntimeException(e);
		}
		
	}

}

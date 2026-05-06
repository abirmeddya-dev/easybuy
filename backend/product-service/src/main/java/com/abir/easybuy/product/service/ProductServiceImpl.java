package com.abir.easybuy.product.service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.abir.easybuy.product.dao.CategoryDao;
import com.abir.easybuy.product.dao.ProductDao;
import com.abir.easybuy.product.dto.ProductResponse;
import com.abir.easybuy.product.entity.Product;
import com.abir.easybuy.product.entity.ProductCategory;
import com.abir.easybuy.product.enums.ProductStatus;

@Service
public class ProductServiceImpl implements ProductService {
	
	private static final Logger log = LoggerFactory.getLogger(ProductServiceImpl.class);
	
	@Autowired
	ProductDao productdao;
	@Autowired
	CategoryDao categoryDao;
	
	@Override
	public ProductResponse retrieveProduct(long id) {
		
		try {
			Product product = productdao.findById(id)
					.orElseThrow(() -> new RuntimeException("No product found"));
			
			ProductResponse productResponse = new ProductResponse(); 
			productResponse.setId(product.getProductId());
			productResponse.setName(product.getProductName());
			productResponse.setDescription(product.getProductDescription());
			
			BigDecimal price = product.getProductPrice();
			BigDecimal discount = product.getDiscountPercentage();
			
			productResponse.setPrice(price);
			
			BigDecimal finalPrice = price.subtract(price.multiply(discount).divide(BigDecimal.valueOf(100),2,RoundingMode.HALF_UP));
			
			productResponse.setFinalPrice(finalPrice);
			productResponse.setAvailable(product.getStockQuantity() > 0 && product.getStatus() == ProductStatus.AVAILABLE);
			
			ProductCategory category = categoryDao.findById(product.getCategoryId())
					.orElseThrow(() -> new RuntimeException("no category present"));
			log.debug("Fetching Product category with id: {}", product.getCategoryId());
			
			productResponse.setCategoryPath(buildCategoryPath(category));			
			productResponse.setBrand(product.getBrand());
			productResponse.setSku(product.getSku());
			productResponse.setImages(product.getProductImage());
			productResponse.setRating(product.getRating());
			productResponse.setRatingCount(product.getRatingCount());
			productResponse.setDiscountPercentage(product.getDiscountPercentage());
			productResponse.setMinOrderQuantity(product.getMinOrderQuantity());
			productResponse.setMaxOrderQuantity(product.getMaxOrderQuantity());
			productResponse.setStatus(product.getStatus());
			return productResponse;
			
		} catch (Exception e) {
			log.error("Error fetching product for {}", id, e);
			throw new RuntimeException(e);
		}
		
	}

	private List<String> buildCategoryPath(ProductCategory category) {
		List<String> path = new ArrayList<>();
		ProductCategory currentCategory = category;
		int counter=0;
		while(currentCategory != null && counter<10) {
			path.add(0,currentCategory.getName());
			
			if(currentCategory.getParentId() != null) {
				currentCategory = categoryDao.findById(currentCategory.getParentId())
						.orElse(null);
			}else {
				break;
			}
			counter++;
		}
		return path;
	}

}

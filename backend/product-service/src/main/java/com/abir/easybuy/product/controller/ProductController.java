package com.abir.easybuy.product.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.abir.easybuy.product.dto.ProductResponse;
import com.abir.easybuy.product.service.ProductService;

@RestController
@RequestMapping("/products")
public class ProductController {
	
	@Autowired
	ProductService productService;
	
    @GetMapping("/{id}")
    public ResponseEntity<ProductResponse> showProduct(@PathVariable String id){
    	ProductResponse productResponse  = productService.retrieveProduct(id);
        return ResponseEntity.ok(productResponse);
    }
    
    //@GetMapping
}
 
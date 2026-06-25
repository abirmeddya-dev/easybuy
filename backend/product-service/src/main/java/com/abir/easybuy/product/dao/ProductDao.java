package com.abir.easybuy.product.dao;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.abir.easybuy.product.entity.Product;

public interface ProductDao extends MongoRepository<Product, String> {

}

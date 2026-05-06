package com.abir.easybuy.product.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.abir.easybuy.product.entity.Product;

public interface ProductDao extends JpaRepository<Product, Long> {

}

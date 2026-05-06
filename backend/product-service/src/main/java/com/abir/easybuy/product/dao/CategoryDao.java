package com.abir.easybuy.product.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.abir.easybuy.product.entity.ProductCategory;

public interface CategoryDao extends JpaRepository<ProductCategory, Long> {

}

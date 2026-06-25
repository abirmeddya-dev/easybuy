package com.abir.easybuy.product.service;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

// NOTE: You may need to import your actual entity and repository classes here
// import com.abir.easybuy.product.model.Product;
// import com.abir.easybuy.product.repository.ProductRepository;

@ExtendWith(MockitoExtension.class) // 1. Tells JUnit 5 to enable Mockito features
class ProductServiceTest {

    // 2. Create a "fake" database repository
    // @Mock
    // private ProductRepository productRepository;

    // 3. Create the real service, and inject the fake repository into it
    // @InjectMocks
    // private ProductService productService;

    @BeforeEach
    void setUp() {
        // Any pre-test setup can go here
    }

    @Test
    void testGetProductById_Success() {
        // --- ARRANGE ---
        // Setup what the mock repository should return when asked for ID 1
        // Product mockProduct = new Product(1L, "Fresh Avocados", 150.0);
        // when(productRepository.findById(1L)).thenReturn(Optional.of(mockProduct));

        // --- ACT ---
        // Call the actual method inside your service
        // Product result = productService.getProductById(1L);

        // --- ASSERT ---
        // Verify the outcome is correct
        // assertNotNull(result);
        // assertEquals("Fresh Avocados", result.getName());
        // assertEquals(150.0, result.getPrice());
        
        // Optional: Verify that the repository's findById method was actually called exactly once
        // verify(productRepository, times(1)).findById(1L);
    }

    @Test
    void testGetProductById_ThrowsExceptionWhenNotFound() {
        // --- ARRANGE ---
        // Simulate the database finding nothing for ID 99
        // when(productRepository.findById(99L)).thenReturn(Optional.empty());

        // --- ACT & ASSERT ---
        // Verify that calling the service with this ID throws a specific Exception
        // assertThrows(RuntimeException.class, () -> productService.getProductById(99L));
    }
}